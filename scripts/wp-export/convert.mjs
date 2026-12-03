// WordPress post HTML (what the REST API calls content.rendered) to Markdown.
//
// The posts were written with Gutenberg and Spectra (uagb) blocks, the Code Block Pro plugin, the
// WordPress embed blocks and the OSMD WordPress plugin. Rendered HTML carries their markup, not
// their settings, so what can't be read from it is guessed or dropped and reported in `issues`:
//   - the language of a code block (guessed from the code unless the markup names it),
//   - a score rendered by the OSMD WordPress plugin (becomes a link to its MusicXML file),
//   - the GitHub-authenticated "Sponsorware" video placeholder (dropped),
//   - videos on YouTube (become a still image that links to the video: nothing from YouTube loads
//     until the visitor follows the link).
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';

const ESC = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Guess a code block's language; Code Block Pro's rendered HTML doesn't say. */
export function guessLanguage(code) {
  const t = code.trim();
  if (/^<\?xml|^<!DOCTYPE|^<(score-(partwise|timewise)|part-list|measure|note|attributes|part|work|identification)\b/i.test(t)) return 'xml';
  if (/^<(!DOCTYPE html|html|head|body|script|div|link|style|span|p|a|section|ul)\b/i.test(t)) return 'html';
  if (/^(\$ ?)?(npm|npx|yarn|pnpm|git|cd|curl|node|mkdir)\s/.test(t)) return 'bash';
  if (/^[[{]/.test(t)) {
    try {
      JSON.parse(t);
      return 'json';
    } catch {
      /* fall through */
    }
  }
  if (/^[.#]?[\w-]+\s*\{[^}]*:[^}]*;/.test(t)) return 'css';
  if (/\b(const|let|var|function|import|export|await|new|class|interface|osmd|=>)\b|[;{}]\s*$|^\/\//m.test(t)) return 'ts';
  return 'text';
}

const YT = /(?:youtube(?:-nocookie)?\.com\/embed\/|youtu\.be\/)([\w-]{6,})/;

/**
 * @param {string} html content.rendered
 * @param {{
 *   media: (url: string, kind?: string) => string,   // registers an upload, returns its new address
 *   link: (url: string) => string,                    // rewrites an internal address
 *   note: (issue: string) => void,                    // records something that did not convert cleanly
 *   language?: (index: number) => string | undefined, // language from the block comments, when known
 *   videoPoster?: (youtubeId: string) => string,
 * }} ctx
 */
export function htmlToMarkdown(html, ctx) {
  const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  const body = document.body;
  let codeIndex = 0;

  const attr = (el, name) => el.getAttribute?.(name) ?? '';
  const text = (el) => (el.textContent ?? '').replace(/ /g, ' ').trim();
  const replaceWith = (el, html2) => {
    const tpl = document.createElement('div');
    tpl.innerHTML = html2;
    el.replaceWith(...tpl.childNodes);
  };

  const fixHref = (raw) => {
    let href = (raw ?? '').trim();
    if (!href) return '';
    const spaced = href.match(/^https?:\/\/(?:%20|\s)+(https?:\/\/.*)$/i);
    if (spaced) href = spaced[1];
    if (/^(mailto:|tel:|#)/i.test(href)) return href;
    let u;
    try {
      u = new URL(href, 'https://opensheetmusicdisplay.org/');
    } catch {
      ctx.note(`link that is not an address: ${href}`);
      return href;
    }
    return ctx.link(u.href);
  };
  const fixSrc = (raw, kind) => {
    const src = (raw ?? '').trim();
    if (!src || src.startsWith('data:')) return src;
    return ctx.media(new URL(src, 'https://opensheetmusicdisplay.org/').href, kind);
  };

  // Plain inline HTML of a node, with only the attributes that matter, for figure captions and table cells.
  const cleanInline = (node) => {
    let out = '';
    for (const child of node.childNodes) {
      if (child.nodeType === 3) out += ESC(child.textContent).replace(/ /g, ' ');
      else if (child.nodeType === 1) {
        const tag = child.nodeName.toLowerCase();
        if (['svg', 'script', 'style', 'button', 'input'].includes(tag)) continue;
        const inner = cleanInline(child);
        if (tag === 'a') {
          const href = fixHref(attr(child, 'href'));
          out += href ? `<a href="${ESC(href)}">${inner}</a>` : inner;
        } else if (tag === 'img') out += imgHtml(child);
        else if (tag === 'br') out += '<br>';
        else if (['strong', 'b'].includes(tag)) out += `<strong>${inner}</strong>`;
        else if (['em', 'i'].includes(tag)) out += `<em>${inner}</em>`;
        else if (['code', 'sup', 'sub', 'kbd', 'u'].includes(tag)) out += `<${tag}>${inner}</${tag}>`;
        else out += inner;
      }
    }
    return out;
  };

  const imgHtml = (img, altFallback = '') => {
    let src = attr(img, 'src');
    if (!src) {
      const first = attr(img, 'srcset').split(',')[0]?.trim().split(/\s+/)[0];
      src = first ?? '';
    }
    const dims = ['width', 'height']
      .map((n) => (/^\d+$/.test(attr(img, n)) ? ` ${n}="${attr(img, n)}"` : ''))
      .join('');
    return `<img src="${ESC(fixSrc(src, 'image'))}" alt="${ESC(attr(img, 'alt') || altFallback)}"${dims} loading="lazy" decoding="async">`;
  };

  // ---- preprocess: turn WordPress blocks into plain elements ---------------------------------
  for (const el of body.querySelectorAll('svg, script, style, button, input, .wp-block-spacer, .wp-block-social-links, .spectra-image-gallery__control-lightbox')) el.remove();

  for (const el of [...body.querySelectorAll('.githubvideoauth-video-placeholder')]) {
    ctx.note('GitHub-authenticated video (Sponsorware plugin placeholder) dropped: the video is not in the REST API');
    replaceWith(el, '<!--sponsorware-video-->');
  }

  for (const el of [...body.querySelectorAll('.phonicscore-opensheetmusicdisplay__placeholder')]) {
    let data = {};
    try {
      data = JSON.parse(text(el.querySelector('code.attributesAsJson') ?? { textContent: '{}' }));
    } catch {
      /* ignore */
    }
    ctx.note(`score rendered by the OSMD WordPress plugin (${data.musicXmlTitle ?? 'unknown'}): replaced by a link to its MusicXML file`);
    if (data.musicXmlUrl) replaceWith(el, `<p><a href="${ESC(data.musicXmlUrl)}">MusicXML: ${ESC(data.musicXmlTitle ?? 'score')}</a></p>`);
    else el.remove();
  }

  for (const el of [...body.querySelectorAll('div.wp-block-kevinbatdorf-code-block-pro')]) {
    const code = el.querySelector('pre.shiki')?.textContent ?? el.querySelector('textarea')?.textContent ?? '';
    const pre = document.createElement('pre');
    const c = document.createElement('code');
    c.setAttribute('data-guess', '1');
    c.textContent = code.replace(/\n$/, '');
    pre.append(c);
    el.replaceWith(pre);
  }

  for (const el of [...body.querySelectorAll('.wp-block-uagb-inline-notice')]) {
    const title = text(el.querySelector('.uagb-notice-title') ?? { textContent: '' });
    const inner = el.querySelector('.uagb-notice-text')?.innerHTML ?? '';
    replaceWith(el, `<blockquote>${title ? `<p><strong>${ESC(title)}</strong></p>` : ''}${inner}</blockquote>`);
  }

  for (const el of [...body.querySelectorAll('.wp-block-file')]) {
    const a = el.querySelector('a[href]');
    if (!a) continue;
    replaceWith(el, `<p><a href="${ESC(attr(a, 'href'))}">${ESC(text(a) || 'Download')}</a></p>`);
  }

  // Caption blocks of the old editor: <dl><dt><a><img></a></dt><dd>caption</dd></dl>
  for (const el of [...body.querySelectorAll('dl[id^="attachment"]')]) {
    const dt = el.querySelector('dt');
    const dd = el.querySelector('dd');
    replaceWith(el, `<figure>${dt?.innerHTML ?? ''}${dd ? `<figcaption>${dd.innerHTML}</figcaption>` : ''}</figure>`);
  }

  // Spectra image gallery: a grid of thumbnails plus a lightbox that repeats every picture. Keep the grid, at full size.
  for (const el of [...body.querySelectorAll('.wp-block-uagb-image-gallery')]) {
    const figures = [...el.querySelectorAll('.spectra-image-gallery__media-wrapper')].map((w) => {
      const src = w.querySelector('source')?.getAttribute('srcset')?.split(',')[0]?.trim().split(/\s+/)[0] ?? attr(w.querySelector('img') ?? el, 'src');
      const cap = text(w.querySelector('.spectra-image-gallery__media-thumbnail-caption') ?? { textContent: '' });
      return `<figure><img src="${ESC(src)}" alt="">${cap ? `<figcaption>${ESC(cap)}</figcaption>` : ''}</figure>`;
    });
    ctx.note(`image gallery (${figures.length} pictures) became a list of figures; the lightbox is gone`);
    replaceWith(el, figures.join(''));
  }

  for (const el of [...body.querySelectorAll('picture')]) {
    const best = el.querySelector('source')?.getAttribute('srcset')?.split(',')[0]?.trim().split(/\s+/)[0];
    const img = el.querySelector('img');
    if (!img) continue;
    if (best) img.setAttribute('src', best);
    img.removeAttribute('srcset');
    img.removeAttribute('width');
    img.removeAttribute('height');
    el.replaceWith(img);
  }

  for (const el of [...body.querySelectorAll('iframe')]) {
    const src = attr(el, 'src');
    const yt = src.match(YT);
    if (yt) {
      const id = yt[1];
      const title = attr(el, 'title') || 'Video';
      const figure = el.closest('figure');
      const cap = figure?.querySelector('figcaption')?.innerHTML ?? '';
      const html2 = `<figure data-yt="${ESC(id)}" data-title="${ESC(title)}">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
      replaceWith(figure ?? el, html2);
      ctx.note(`YouTube video "${title}" (${id}) became a still image that links to YouTube`);
    } else {
      ctx.note(`iframe dropped: ${src}`);
      el.remove();
    }
  }

  // A link the editor split in two ("Discord channe" + "l") becomes one again.
  for (const a of [...body.querySelectorAll('a[href]')]) {
    let next = a.nextSibling;
    while (next && next.nodeType === 1 && next.nodeName === 'A' && attr(next, 'href') === attr(a, 'href')) {
      a.append(...next.childNodes);
      const after = next.nextSibling;
      next.remove();
      next = after;
    }
  }

  // Empty paragraphs and paragraphs holding only breaks.
  for (const p of [...body.querySelectorAll('p')]) if (!text(p) && !p.querySelector('img, video, a, iframe')) p.remove();

  // ---- Markdown -------------------------------------------------------------------------------
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    emDelimiter: '_',
    strongDelimiter: '**',
    hr: '---',
    linkStyle: 'inlined',
    br: '\\',
    // A figure that only holds a video marker has no text and no void element: Turndown would call it blank.
    blankReplacement: (content, node) =>
      node.getAttribute?.('data-yt') ? figureReplacement(content, node) : node.isBlock ? '\n\n' : '',
  });
  td.keep(['sup', 'sub', 'kbd', 'u']);

  td.addRule('h1AsH2', {
    filter: (node) => node.nodeName === 'H1' && !ctx.keepH1,
    replacement: (content) => `\n\n## ${content.trim()}\n\n`,
  });

  td.addRule('link', {
    filter: (node) => node.nodeName === 'A',
    replacement: (content, node) => {
      const href = fixHref(attr(node, 'href'));
      if (!href) return content;
      if (!content.trim()) return '';
      const title = attr(node, 'title');
      return `[${content}](${href.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/ /g, '%20')}${title ? ` "${title.replace(/"/g, '')}"` : ''})`;
    },
  });

  td.addRule('image', {
    filter: 'img',
    replacement: (_c, node) => imgHtml(node),
  });

  td.addRule('figure', {
    filter: 'figure',
    replacement: (c, node) => figureReplacement(c, node),
  });
  function figureReplacement(_c, node) {
    {
      const yt = attr(node, 'data-yt');
      const cap = node.querySelector('figcaption');
      const capHtml = cap ? `<figcaption>${cleanInline(cap)}</figcaption>` : '';
      if (yt) {
        const title = attr(node, 'data-title');
        const poster = ctx.videoPoster?.(yt) ?? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
        const watch = `https://www.youtube.com/watch?v=${ESC(yt)}`;
        const own = cap ? `${cleanInline(cap)} ` : '';
        return `\n\n<figure>\n<a href="${watch}"><img src="${ESC(poster)}" alt="${ESC(title)}" loading="lazy" decoding="async"></a>\n<figcaption>${own}<a href="${watch}">${ESC(ctx.strings.watchOn)}: ${ESC(title)}</a></figcaption>\n</figure>\n\n`;
      }
      const video = node.querySelector('video');
      if (video) return `\n\n${['<figure>', videoHtml(video), capHtml, '</figure>'].filter(Boolean).join('\n')}\n\n`;
      const img = node.querySelector('img');
      if (!img) return text(node) ? `\n\n${text(node)}\n\n` : '';
      const a = img.closest('a');
      let inner = imgHtml(img, a && cap ? text(cap) : a ? (attr(img, 'src').split('/').pop() ?? '').replace(/\.\w+$/, '').replace(/[-_]+/g, ' ') : '');
      if (a && attr(a, 'href')) inner = `<a href="${ESC(fixHref(attr(a, 'href')))}">${inner}</a>`;
      return `\n\n${['<figure>', inner, capHtml, '</figure>'].filter(Boolean).join('\n')}\n\n`;
    }
  }

  const videoHtml = (v) => {
    const src = attr(v, 'src') || attr(v.querySelector('source') ?? { getAttribute: () => '' }, 'src');
    const poster = attr(v, 'poster');
    const dims = ['width', 'height'].map((n) => (/^\d+$/.test(attr(v, n)) ? ` ${n}="${attr(v, n)}"` : '')).join('');
    return `<video controls preload="none"${dims}${poster ? ` poster="${ESC(fixSrc(poster, 'image'))}"` : ''} src="${ESC(fixSrc(src.replace(/\?_=\d+$/, ''), 'video'))}"></video>`;
  };
  td.addRule('video', {
    filter: 'video',
    replacement: (_c, node) => `\n\n${videoHtml(node)}\n\n`,
  });

  td.addRule('table', {
    filter: 'table',
    replacement: (_c, node) => {
      const rows = [...node.querySelectorAll('tr')]
        .map((tr) => {
          const cells = [...tr.children].map((c) => `<${c.nodeName.toLowerCase()}>${cleanInline(c)}</${c.nodeName.toLowerCase()}>`).join('');
          return `<tr>${cells}</tr>`;
        })
        .join('\n');
      return `\n\n<table>\n${rows}\n</table>\n\n`;
    },
  });

  td.addRule('pre', {
    filter: 'pre',
    replacement: (_c, node) => {
      const code = node.querySelector('code');
      const raw = (code ?? node).textContent.replace(/ /g, ' ').replace(/\n$/, '');
      let lang = attr(code ?? node, 'lang') || (attr(code ?? node, 'class').match(/language-([\w-]+)/)?.[1] ?? '');
      let how = 'markup';
      if (!lang) {
        lang = ctx.language?.(codeIndex) ?? '';
        how = lang ? 'block comment' : 'guessed';
        if (!lang) lang = guessLanguage(raw);
      }
      ctx.code?.({ index: codeIndex, lang, how });
      codeIndex++;
      const fence = '`'.repeat(Math.max(3, ...[...raw.matchAll(/`+/g)].map((m) => m[0].length + 1)));
      return `\n\n${fence}${lang === 'text' ? 'text' : lang}\n${raw}\n${fence}\n\n`;
    },
  });

  td.addRule('wpComment', {
    filter: (node) => node.nodeType === 8,
    replacement: () => '',
  });

  let md = td.turndown(body);
  md = md
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/^\\$/gm, '')
    .replace(/\\\n(?=\n)/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim() + '\n';
  return md;
}

/** Plain text of a Markdown/HTML fragment, for descriptions. */
export function plainText(html) {
  const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  return (document.body.textContent ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

/** Plain text of each paragraph (outside figures, code and quotes), for descriptions. */
export function paragraphs(html) {
  const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  return [...document.body.querySelectorAll('p')]
    .filter((p) => !p.closest('figure, pre, blockquote, table, .wp-block-uagb-inline-notice'))
    .map((p) => (p.textContent ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim());
}
