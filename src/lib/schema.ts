/**
 * schema.org JSON-LD for every page that passes no graph of its own (blog posts pass their
 * BlogPosting): Organization + WebSite + WebPage in the page's language, built with
 * @jdevalk/seo-graph-core like osmd-wp.com and musicxml.tools. The home page adds OSMD itself,
 * with the version and release date npm reports at build time (src/data/stats.ts); the custom
 * development page adds the service, in the page's own words. No ratings, no reviews.
 */
import { makeIds, assembleGraph, buildWebSite, buildWebPage, buildPiece } from '@jdevalk/seo-graph-core';
import { site } from '../site.config';

export const ids = makeIds({ siteUrl: site.url });
const ORG = 'phonicscore';
const LIBRARY_ID = `${site.url}/#osmd`;

/** OSMD as the home page shows it: its description, and the npm version and its release day. */
export interface LibraryFacts {
  description: string;
  version: string;
  /** YYYY-MM-DD */
  released: string;
}

/** The custom development offer: the page's title and description. */
export interface ServiceFacts {
  name: string;
  description: string;
}

function organization() {
  return buildPiece({
    '@type': 'Organization',
    '@id': ids.organization(ORG),
    name: 'PhonicScore',
    legalName: site.legalName,
    url: 'https://phonicscore.com/',
  } as never);
}

/** The library: free and open source (BSD-3-Clause), TypeScript, for browsers and Node.js. */
function library(f: LibraryFacts) {
  return buildPiece({
    '@type': ['SoftwareApplication', 'SoftwareSourceCode'],
    '@id': LIBRARY_ID,
    name: site.name,
    alternateName: 'OSMD',
    description: f.description,
    url: `${site.url}/`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web browsers, Node.js',
    programmingLanguage: 'TypeScript',
    codeRepository: site.links.github,
    license: 'https://opensource.org/licenses/BSD-3-Clause',
    softwareVersion: f.version,
    dateModified: f.released,
    isAccessibleForFree: true,
    // Price 0 needs no currency: free is free in every currency.
    offers: { '@type': 'Offer', price: '0' },
    sameAs: [site.links.github, site.links.npm],
    publisher: { '@id': ids.organization(ORG) },
  } as never);
}

function service(url: string, s: ServiceFacts) {
  return buildPiece({
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    description: s.description,
    url,
    provider: { '@id': ids.organization(ORG) },
  } as never);
}

export function pageGraph(opts: {
  url: string;
  title: string;
  description?: string;
  lang: string;
  library?: LibraryFacts;
  service?: ServiceFacts;
}) {
  const { url, title, description, lang, library: lib, service: offer } = opts;
  const page = buildWebPage(
    {
      url,
      name: title,
      ...(description ? { description } : {}),
      isPartOf: { '@id': ids.website },
      inLanguage: lang,
      ...(lib ? { about: { '@id': LIBRARY_ID } } : {}),
      ...(offer ? { mainEntity: { '@id': `${url}#service` } } : {}),
    },
    ids,
  );
  return assembleGraph([
    organization(),
    buildWebSite({ url: `${site.url}/`, name: site.name, inLanguage: lang, publisher: { '@id': ids.organization(ORG) } }, ids),
    page,
    ...(lib ? [library(lib)] : []),
    ...(offer ? [service(url, offer)] : []),
  ] as never);
}
