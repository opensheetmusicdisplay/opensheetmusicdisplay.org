// The AI accompaniment demo (src/pages/demos/ai-accompaniment/), served behind the demo's login
// like everything under /demos/ai-accompaniment/ (worker/routes/ai-accompaniment.ts). Kept out
// of the Astro bundle on purpose: files in /_astro/ are public.
//
// What it does, in order:
//  1. renders the score with OSMD Extended 3.0.0 (src/vendor/osmd-extended, the home page's build);
//  2. on Generate, exports the score's playback to MP3 in the browser (OSMD Extended's
//     AudioExporter, lamejs from this folder) and sends that MP3 with the chosen model's id to the
//     Worker, which starts the generation at the AI service;
//  3. polls the Worker every 5 seconds until the service is done, then fetches the backing
//     track(s) through the Worker;
//  4. plays the backing track and, if asked, the score's own audio, sample-synced in Web Audio,
//     with the cursor following the starting tempo.
// Ported from the WordPress demo's "Play with AI".

const root = document.querySelector('[data-ai-demo]');
if (root) main(root);

function main(root) {
  const $ = (sel) => root.querySelector(sel);
  const api = root.dataset.api;
  const lameUrl = new URL(root.dataset.lame, location.href).href; // absolute: the encoder runs in blob: workers
  const ui = {
    file: $('[data-file]'),
    scoreName: $('[data-score-name]'),
    model: $('[data-model]'),
    generate: $('[data-generate]'),
    fresh: $('[data-fresh]'),
    limits: $('[data-limits]'),
    status: $('[data-status]'),
    pane: $('[data-pane]'),
    host: $('[data-osmd]'),
    play: $('[data-play]'),
    restart: $('[data-restart]'),
    take: $('[data-take]'),
    scoreAudio: $('[data-score-audio]'),
    volume: $('[data-volume]'),
    delay: $('[data-delay]'),
    delayValue: $('[data-delay-value]'),
    download: $('[data-download]'),
  };
  const playerControls = [ui.play, ui.restart, ui.take, ui.scoreAudio, ui.volume, ui.delay];
  const waits = Object.fromEntries([...ui.model.options].map((o) => [o.value, { label: o.dataset.label, wait: o.dataset.wait }]));

  let lib;
  let osmd;
  let scoreId = 'clementi-op36-1';
  let exported = null; // { blob, audioBuffer, durationSeconds, noteCount, cursorTimes, settings }
  let takes = []; // { seconds, buffer, blob }
  let takeIndex = 0;
  let run = 0; // bumps when the score changes, so a running generation stops updating the page

  // ---- status line ----
  const setStatus = (message, isError = false) => {
    ui.status.textContent = message;
    ui.status.classList.toggle('text-accent', isError);
    ui.status.dataset.error = String(isError);
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const minutes = (ms) => {
    const s = Math.round(ms / 1000);
    return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
  };

  async function getJson(url) {
    const res = await fetch(url, { credentials: 'same-origin' });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || `The demo answered HTTP ${res.status}.`);
    return body;
  }

  async function refreshLimits() {
    try {
      const l = await getJson(`${api}limits`);
      const mine = Math.max(0, l.visitor.limit - l.visitor.used);
      const all = Math.max(0, l.total.limit - l.total.used);
      ui.limits.textContent =
        `Today you have ${mine} of ${l.visitor.limit} generations left; ${all} of ${l.total.limit} are left for all testers. ` +
        'Both reset at midnight UTC.';
    } catch {
      ui.limits.textContent = '';
    }
  }

  // ---- OSMD ----
  /** OSMD's dark mode in the site's colors (the kit's lib/score-scheme.js, inlined: this file is not bundled). */
  function scoreScheme() {
    const html = document.documentElement;
    if (html.dataset.theme !== 'dark') return { darkMode: false };
    const style = getComputedStyle(html);
    return {
      darkMode: true,
      defaultColorMusic: style.getPropertyValue('--color-ink').trim(),
      pageBackgroundColor: style.getPropertyValue('--color-score').trim(),
    };
  }

  let libPromise;
  const loadLib = () =>
    (libPromise ??= new Promise((resolve, reject) => {
      if (window.opensheetmusicdisplay) return resolve(window.opensheetmusicdisplay);
      const script = document.createElement('script');
      script.src = root.dataset.osmd;
      script.async = true;
      script.onload = () => (window.opensheetmusicdisplay ? resolve(window.opensheetmusicdisplay) : reject(new Error('OSMD did not register')));
      script.onerror = () => reject(new Error('OSMD failed to load'));
      document.head.append(script);
    }));

  async function loadScore(source, id, name) {
    run++;
    stopPlayback();
    clearTakes();
    exported = null;
    scoreId = id;
    ui.generate.disabled = true;
    setStatus('Loading the score…');
    try {
      lib = await loadLib();
      if (!osmd) {
        osmd = new lib.OpenSheetMusicDisplay(ui.host, {
          autoResize: true,
          backend: 'svg',
          cursorsOptions: [{ type: 0, color: '#ff6600', alpha: 0.4, follow: false }],
          ...scoreScheme(),
        });
        new MutationObserver(() => {
          osmd.setOptions(scoreScheme());
          osmd.render();
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      }
      await osmd.load(source);
      osmd.zoom = ui.host.clientWidth < 520 ? 0.55 : 0.75;
      osmd.render();
      if (!osmd.cursor) osmd.enableOrDisableCursors(true);
      osmd.cursor?.hide();
      ui.scoreName.textContent = name;
      ui.pane.scrollTo({ top: 0 });
      ui.generate.disabled = false;
      setStatus('Pick a model and press Generate.');
    } catch (err) {
      console.error(err);
      setStatus('This file did not load as MusicXML. Try another one.', true);
    }
  }

  /** The cursor's steps in seconds at the starting tempo (repeats included; tempo changes are not followed). */
  function cursorTimes() {
    try {
      const bpm = osmd.Sheet.DefaultStartTempoInBpm || 120;
      osmd.cursor.reset();
      const it = osmd.cursor.Iterator.clone();
      const times = [];
      for (let guard = 0; !it.EndReached && guard < 100000; guard++) {
        times.push((it.CurrentEnrolledTimestamp.RealValue * 240) / bpm);
        it.moveToNextVisibleVoiceEntry(false);
      }
      return times;
    } catch (err) {
      console.warn('No cursor timing for this score:', err);
      return [];
    }
  }

  /** Tempo, key and beats per bar of the first measure, for the ACE-Step models (the Worker checks them again). */
  function musicSettings() {
    const settings = {};
    try {
      const bpm = Math.round(osmd.Sheet.DefaultStartTempoInBpm);
      if (bpm >= 30 && bpm <= 300) settings.bpm = String(bpm);
    } catch {
      /* the model decides */
    }
    try {
      const first = osmd.Sheet.SourceMeasures[0];
      const beats = first.ActiveTimeSignature?.Numerator;
      if ([2, 3, 4, 6].includes(beats)) settings.beats = String(beats);
      for (const entry of first.FirstInstructionsStaffEntries ?? []) {
        for (const instruction of entry?.Instructions ?? []) {
          if (typeof instruction.Key === 'number' && 'Mode' in instruction) {
            const name = keyName(instruction.Key, instruction.Mode);
            if (name) settings.key = name;
            return settings;
          }
        }
      }
    } catch {
      /* the model decides */
    }
    return settings;
  }

  /** "F major", "A minor" from fifths and mode (OSMD's KeyEnum: major 0, minor 1, none 2); other modes: none. */
  function keyName(fifths, mode) {
    if (mode !== 0 && mode !== 1 && mode !== 2) return undefined;
    let tonic = (((fifths * 7) % 12) + 12) % 12;
    if (mode === 1) tonic = (tonic + 9) % 12;
    const names = fifths < 0
      ? ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
      : ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    return `${names[tonic]} ${mode === 1 ? 'minor' : 'major'}`;
  }

  // ---- generating ----
  const MAX_WAIT_MS = 25 * 60_000;
  /** The services' progress words, as the status line says them. */
  const STAGES = {
    PENDING: 'queued',
    TEXT_SUCCESS: 'arrangement written, rendering the audio',
    FIRST_SUCCESS: 'first clip done, finishing the second',
    preparing: 'preparing',
    queued: 'queued',
    running: 'running',
    streaming: 'rendering the audio',
    processing: 'processing',
  };
  const cacheKey = (model) => `osmd-ai-demo/${model}/${scoreId}/${exported.noteCount}/${exported.durationSeconds.toFixed(2)}`;
  const readCache = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const writeCache = (key, id) => {
    try {
      localStorage.setItem(key, id);
    } catch {
      /* private mode: no reuse */
    }
  };

  async function exportScore() {
    setStatus('Rendering the score to MP3 in your browser…');
    const player = new lib.BasicAudioPlayer();
    player.SoundfontInstrumentOptions.from = '/soundfonts/';
    player.SoundfontInstrumentOptions.fromPercussion = '/soundfonts/FluidR3_GM/';
    // This site has samples for the piano and drums only (public/soundfonts/): every other
    // instrument is rendered with the piano for the export, then set back.
    const PIANO = 0;
    const PERCUSSION = 128;
    const changed = [];
    for (const instrument of osmd.Sheet.Instruments ?? []) {
      const id = instrument.MidiInstrumentId;
      if (id !== PIANO && id !== PERCUSSION) {
        changed.push([instrument, id]);
        instrument.MidiInstrumentId = PIANO;
      }
    }
    try {
      const exporter = new lib.AudioExporter(osmd.Sheet.musicPartManager ?? osmd.Sheet.MusicPartManager, player);
      const result = await exporter.export({ format: 'mp3', download: false, mp3Kbps: 128, mp3UseWasm: false, lamejsUrl: lameUrl });
      return { ...result, pianoStandIn: changed.length > 0, cursorTimes: cursorTimes(), settings: musicSettings() };
    } finally {
      for (const [instrument, id] of changed) instrument.MidiInstrumentId = id;
    }
  }

  async function generate() {
    const mine = ++run;
    const model = ui.model.value;
    const { label, wait } = waits[model];
    ui.generate.disabled = true;
    stopPlayback();
    try {
      exported ??= await exportScore();
      if (mine !== run) return;
      const key = cacheKey(model);
      let id = ui.fresh.checked ? null : readCache(key);
      let job = null;
      if (id) {
        setStatus('Checking the take this browser generated earlier…');
        job = await getJson(`${api}jobs/${id}`).catch(() => null);
      }
      if (!job || job.status === 'failed') {
        setStatus(`Sending the MP3 (${(exported.blob.size / 1024 / 1024).toFixed(1)} MB) to ${label}…`);
        const params = new URLSearchParams({ model, ...exported.settings });
        const res = await fetch(`${api}jobs?${params}`, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'audio/mpeg' },
          body: exported.blob,
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.error || `The demo answered HTTP ${res.status}.`);
        id = body.id;
        writeCache(key, id);
        job = body;
      }
      const started = Date.now();
      while (job.status === 'running') {
        if (mine !== run) return;
        // The Worker gives up after 20 minutes; the page stops a little later, whatever it hears.
        if (Date.now() - started > MAX_WAIT_MS) {
          throw new Error(`Stopped waiting after ${MAX_WAIT_MS / 60000} minutes. Press Generate again later: if the take arrived meanwhile, it is reused, not paid again.`);
        }
        const stage = STAGES[job.stage] ? ` (${STAGES[job.stage]})` : '';
        setStatus(`${label} is generating${stage}: ${minutes(Date.now() - started)} so far, usually ${wait}.${job.note ? ` ${job.note}` : ''}`);
        await sleep(5000);
        job = await getJson(`${api}jobs/${id}`);
      }
      if (job.status !== 'done') throw new Error(job.error || 'The generation failed.');
      const clips = job.clips.filter((c) => c.available);
      if (!clips.length) throw new Error('The service put the audio on a server this demo does not fetch from.');
      setStatus(`Downloading ${clips.length > 1 ? `${clips.length} takes` : 'the backing track'}…`);
      const fetched = [];
      for (const clip of clips) {
        const res = await fetch(`${api}jobs/${id}/audio/${clip.index}`, { credentials: 'same-origin' });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Download failed: HTTP ${res.status}.`);
        const bytes = await res.arrayBuffer();
        const blob = new Blob([bytes], { type: 'audio/mpeg' }); // before decoding, which detaches the bytes
        const buffer = await audio().ctx.decodeAudioData(bytes);
        fetched.push({ seconds: buffer.duration, buffer, blob });
      }
      if (mine !== run) return;
      setTakes(fetched);
      setStatus(
        `Ready: press Play.${exported.pianoStandIn ? ' The score was rendered with piano samples (this site has no others yet).' : ''}${takes.length > 1 ? ` ${takes.length} takes came back; the one closest to the piece's length (${exported.durationSeconds.toFixed(1)} s) is selected.` : ''}`,
      );
    } catch (err) {
      console.error(err);
      if (mine === run) setStatus(err.message || String(err), true);
    } finally {
      if (mine === run) ui.generate.disabled = false;
      refreshLimits();
    }
  }

  /** Suno returns about two clips: pick the one closest to the piece, counting a short one double (its last bars would lack backing). */
  function closestTake(list, seconds) {
    const badness = (t) => (t.seconds >= seconds ? t.seconds - seconds : (seconds - t.seconds) * 2);
    return list.reduce((best, t, i) => (badness(t) < badness(list[best]) ? i : best), 0);
  }

  function setTakes(list) {
    clearTakes();
    takes = list;
    takeIndex = closestTake(takes, exported.durationSeconds);
    ui.take.replaceChildren(
      ...takes.map((t, i) => new Option(`Take ${i + 1} (${t.seconds.toFixed(1)} s)`, String(i), false, i === takeIndex)),
    );
    for (const c of playerControls) c.disabled = false;
    updateDownload();
  }

  function clearTakes() {
    takes = [];
    pausedAt = 0;
    cursorIndex = 0;
    ui.take.replaceChildren(new Option('No take yet', ''));
    for (const c of playerControls) c.disabled = true;
    if (ui.download.href) URL.revokeObjectURL(ui.download.href);
    ui.download.removeAttribute('href');
    ui.download.hidden = true;
  }

  function updateDownload() {
    if (ui.download.href) URL.revokeObjectURL(ui.download.href);
    ui.download.href = URL.createObjectURL(takes[takeIndex].blob);
    ui.download.download = `${scoreId}-${ui.model.value}-take-${takeIndex + 1}.mp3`;
    ui.download.hidden = false;
  }

  // ---- playing ----
  let a; // the Web Audio graph
  let sources = [];
  let playing = false;
  let pausedAt = 0; // seconds into the piece
  let startedAt = 0; // context time of the current start
  let raf = 0;
  let cursorIndex = 0;

  function audio() {
    if (a) return a;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    // Score plus a loudly mastered backing track can pass full scale: a limiter-like compressor.
    const mix = ctx.createDynamicsCompressor();
    mix.threshold.value = -6;
    mix.knee.value = 6;
    mix.ratio.value = 12;
    mix.attack.value = 0.003;
    mix.release.value = 0.25;
    mix.connect(ctx.destination);
    const tail = ctx.createGain(); // fades the backing out where the score's music ends
    const backing = ctx.createGain();
    tail.connect(backing).connect(mix);
    const score = ctx.createGain();
    score.connect(mix);
    a = { ctx, tail, backing, score };
    applyVolumes();
    return a;
  }

  function applyVolumes() {
    if (!a) return;
    a.backing.gain.setTargetAtTime(Number(ui.volume.value), a.ctx.currentTime, 0.03);
    a.score.gain.setTargetAtTime(ui.scoreAudio.checked ? 1 : 0, a.ctx.currentTime, 0.03);
  }

  const delaySeconds = () => Number(ui.delay.value) || 0;
  const piecePosition = () => (playing ? a.ctx.currentTime - startedAt + pausedAt : pausedAt);

  function setPlayLabel() {
    ui.play.textContent = playing ? 'Pause' : 'Play';
    ui.play.setAttribute('aria-pressed', String(playing));
  }

  function startPlayback() {
    const { ctx, tail, score } = audio();
    ctx.resume();
    const take = takes[takeIndex];
    const startAt = ctx.currentTime + 0.05;
    const tracks = [
      { buffer: exported.audioBuffer, out: score, shift: 0 },
      // positive delay plays the backing later: its buffer position lags the piece
      { buffer: take.buffer, out: tail, shift: -delaySeconds() },
    ];
    let last;
    let lastEnd = -Infinity;
    sources = tracks.map((t) => {
      const src = ctx.createBufferSource();
      src.buffer = t.buffer;
      src.connect(t.out);
      const pos = pausedAt + t.shift;
      if (pos >= 0) src.start(startAt, Math.min(pos, t.buffer.duration));
      else src.start(startAt - pos, 0);
      const end = startAt + t.buffer.duration - pos;
      if (end > lastEnd) [last, lastEnd] = [src, end];
      return src;
    });
    last.onended = () => {
      if (!playing) return;
      playing = false;
      pausedAt = 0;
      stopCursor();
      setPlayLabel();
    };
    // Fade the backing out over 1.5 s once the score's own music has ended.
    const end = exported.durationSeconds - pausedAt;
    tail.gain.cancelScheduledValues(ctx.currentTime);
    tail.gain.setValueAtTime(1, ctx.currentTime);
    if (end > 0) {
      tail.gain.setValueAtTime(1, startAt + end);
      tail.gain.linearRampToValueAtTime(0, startAt + end + 1.5);
    } else tail.gain.setValueAtTime(0, ctx.currentTime);
    startedAt = startAt;
    playing = true;
    setPlayLabel();
    startCursor();
  }

  function stopSources() {
    for (const s of sources) {
      s.onended = null;
      try {
        s.stop();
      } catch {
        /* never started */
      }
    }
    sources = [];
  }

  function stopPlayback() {
    if (!playing) return;
    pausedAt = piecePosition();
    playing = false;
    stopSources();
    stopCursor();
    setPlayLabel();
  }

  /** Restarts a running playback in place, so a change (take, delay) is heard at once. */
  function restartInPlace() {
    if (!playing) return;
    stopPlayback();
    startPlayback();
  }

  // ---- the cursor ----
  function followCursor() {
    const el = osmd.cursor?.cursorElement;
    if (!el) return;
    const c = el.getBoundingClientRect();
    const p = ui.pane.getBoundingClientRect();
    if (c.top < p.top + 4 || c.bottom > p.bottom - 4) ui.pane.scrollTo({ top: ui.pane.scrollTop + (c.top - p.top) - 12, behavior: 'smooth' });
  }

  function startCursor() {
    const times = exported.cursorTimes;
    if (!times.length || !osmd.cursor) return;
    const pos = piecePosition();
    // Jump to the step for `pos` (from the start: the cursor only moves forward).
    let target = 0;
    while (target + 1 < times.length && times[target + 1] <= pos) target++;
    if (target < cursorIndex || cursorIndex === 0) {
      osmd.cursor.reset();
      cursorIndex = 0;
    }
    while (cursorIndex < target) {
      osmd.cursor.next();
      cursorIndex++;
    }
    osmd.cursor.show();
    followCursor();
    const tick = () => {
      if (!playing) return;
      const now = piecePosition();
      let moved = false;
      while (cursorIndex + 1 < times.length && times[cursorIndex + 1] <= now) {
        osmd.cursor.next();
        cursorIndex++;
        moved = true;
      }
      if (moved) followCursor();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function stopCursor() {
    cancelAnimationFrame(raf);
  }

  // ---- wiring ----
  ui.generate.addEventListener('click', () => void generate());
  ui.play.addEventListener('click', () => {
    if (!takes.length) return;
    if (playing) stopPlayback();
    else startPlayback();
  });
  ui.restart.addEventListener('click', () => {
    const was = playing;
    stopPlayback();
    pausedAt = 0;
    cursorIndex = 0;
    osmd.cursor?.reset();
    ui.pane.scrollTo({ top: 0, behavior: 'smooth' });
    if (was) startPlayback();
  });
  ui.take.addEventListener('change', () => {
    takeIndex = Number(ui.take.value) || 0;
    updateDownload();
    restartInPlace();
  });
  ui.scoreAudio.addEventListener('change', applyVolumes);
  ui.volume.addEventListener('input', applyVolumes);
  ui.delay.addEventListener('input', () => {
    ui.delayValue.textContent = `${delaySeconds() > 0 ? '+' : ''}${delaySeconds().toFixed(2)} s`;
  });
  ui.delay.addEventListener('change', restartInPlace);
  ui.file.addEventListener('change', () => {
    const file = ui.file.files?.[0];
    if (file) void loadScore(file, file.name.replace(/\.(musicxml|mxl|xml)$/i, '').replace(/[^\w.-]+/g, '_').slice(0, 60) || 'score', file.name);
  });
  ui.model.addEventListener('change', () => {
    stopPlayback();
    clearTakes();
    setStatus('Press Generate for this model.');
  });

  // OSMD and the score load when the demo comes into view (on most screens: at once).
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      void loadScore(root.dataset.score, scoreId, ui.scoreName.textContent);
    },
    { rootMargin: '200px' },
  );
  io.observe(root);
  void refreshLimits();
}
