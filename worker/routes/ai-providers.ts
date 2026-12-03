/**
 * The three AI music services behind the AI accompaniment demo, spoken to by the Worker only.
 * Every host, path, method and body field is written here; nothing the browser sends becomes
 * part of a URL or a body except the MP3 itself, the model's id (looked up in ai-models.ts) and
 * three numbers or words checked against fixed patterns (tempo, key, beats per bar).
 *
 * Each generation is a job the service runs for seconds to minutes. `submit` starts it (one or
 * two requests) and returns the service's task id; `poll` asks once how it is going. The Worker
 * never waits for a generation: the browser polls the Worker, and each of its polls costs at
 * most one request to the service.
 *
 * Every piece of text a service writes (error messages, status words, reasons) goes through
 * `Call.clean` before it is used: the route's function that removes every secret first and
 * shortens afterwards, so a key can't survive half-cut.
 *
 * The request flows are ported from the WordPress demo.
 */
import { BACKING_PROMPT, KIE_CALLBACK, KIE_TITLE, type AiModel, type KieModel, type MurekaModel, type Provider, type RunwareModel } from './ai-models';

/** Where each service's API lives. Nothing else is ever called with a key. */
export const API = {
  runware: 'https://api.runware.ai/v1',
  murekaUpload: 'https://api.mureka.ai/v1/files/upload',
  murekaGenerate: 'https://api.mureka.ai/v1/track/generate',
  murekaQuery: 'https://api.mureka.ai/v1/song/query/',
  kieUpload: 'https://kieai.redpandaai.co/api/file-base64-upload',
  kieGenerate: 'https://api.kie.ai/api/v1/generate/',
  kieRecord: 'https://api.kie.ai/api/v1/generate/record-info',
} as const;

/**
 * The hosts a finished generation's audio may be fetched from, per service: the ones the
 * WordPress demo fetched from. A result anywhere else is refused, not fetched.
 */
export const RESULT_HOSTS: Record<Provider, readonly string[]> = {
  runware: ['am.runware.ai'],
  mureka: ['cdn.mureka.ai'],
  kie: ['tempfile.redpandaai.co', 'tempfile.aiquickdraw.com'],
};

export const resultHostAllowed = (provider: Provider, url: string): boolean => {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && RESULT_HOSTS[provider].includes(u.hostname);
  } catch {
    return false;
  }
};

/** One finished clip: where it is (server side only) and how long, when the service says. */
export interface Clip {
  url: string;
  seconds?: number;
}

export type PollResult =
  | { status: 'running'; stage?: string }
  | { status: 'done'; clips: Clip[] }
  | { status: 'failed'; error: string };

/** The musical settings a Runware cover is conditioned on, already checked by the route. */
export interface MusicSettings {
  bpm?: number;
  keyScale?: string;
  timeSignature?: number;
}

/**
 * Why a call to a service failed. Only `rejected` is free: the service refused explicitly (an
 * HTTP 4xx, or an error body) before starting any work. `timeout` (no answer in time) and
 * `failed` (unreachable after the request may have gone out, a 5xx, a body we can't read, an
 * answer without a task id) may have started paid work, so the route counts them.
 */
export class ProviderError extends Error {
  constructor(
    message: string,
    readonly kind: 'rejected' | 'timeout' | 'failed',
  ) {
    super(message);
  }
}

export interface Call {
  key: string;
  timeoutMs: number;
  /** Secrets out first, then shortened to `max` characters: for every text a service writes. */
  clean: (text: unknown, max?: number) => string;
}

const TASK_ID = /^[A-Za-z0-9._:-]{1,128}$/;
/** 4xx is a refusal (free); anything else unexpected may have started work. */
const kindFor = (status: number): 'rejected' | 'failed' => (status >= 400 && status < 500 ? 'rejected' : 'failed');

/** fetch with a deadline; a network failure or the deadline becomes a ProviderError without detail. */
async function call(name: string, url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  try {
    return await fetch(url, { ...init, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    throw timedOut
      ? new ProviderError(`${name} did not answer within ${Math.round(timeoutMs / 1000)} seconds.`, 'timeout')
      : new ProviderError(`${name} could not be reached.`, 'failed');
  }
}

/** A JSON object, or a ProviderError naming the HTTP status (a refusal when it is a 4xx). */
async function jsonOf(name: string, res: Response): Promise<Record<string, unknown>> {
  const text = await res.text();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw new ProviderError(`${name} answered HTTP ${res.status} without JSON.`, kindFor(res.status));
  }
  if (!body || typeof body !== 'object') throw new ProviderError(`${name} answered HTTP ${res.status} with an unexpected body.`, kindFor(res.status));
  return body as Record<string, unknown>;
}

const bearer = (key: string) => ({ Authorization: `Bearer ${key}` });

/** Base64 of the MP3, in chunks of a multiple of 3 bytes so the pieces join without padding. */
export function toBase64(bytes: Uint8Array): string {
  const parts: string[] = [];
  const CHUNK = 3 * 8192;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    parts.push(btoa(String.fromCharCode(...bytes.subarray(i, i + CHUNK))));
  }
  return parts.join('');
}

/** The MP3 as each service takes it. Built before the route reserves a slot (see `prepare`). */
export interface Prepared {
  mp3: Uint8Array;
  /** data:audio/mpeg;base64,… for Runware and kie.ai; Mureka takes the bytes as a file. */
  dataUri?: string;
}

/**
 * The CPU-heavy step (base64, measured at about 20 ms per MB), done before the route reserves a
 * generation: if the Worker runs out of CPU time here, nothing has been counted or sent.
 */
export function prepare(model: AiModel, mp3: Uint8Array): Prepared {
  return model.provider === 'mureka' ? { mp3 } : { mp3, dataUri: `data:audio/mpeg;base64,${toBase64(mp3)}` };
}

// ---- Runware: ACE-Step covers. One endpoint, an array of tasks; async delivery, polled. ----

async function runwareSubmit(model: RunwareModel, input: Prepared, settings: MusicSettings, c: Call): Promise<string> {
  const taskUUID = crypto.randomUUID();
  const task: Record<string, unknown> = {
    taskType: 'audioInference',
    taskUUID,
    model: model.model,
    positivePrompt: BACKING_PROMPT,
    inputs: { audio: input.dataUri },
    strength: model.strength,
    steps: model.steps,
    deliveryMethod: 'async',
    outputFormat: 'MP3',
    numberResults: 1,
    includeCost: true,
    settings: { lyrics: '[instrumental]', ...settings },
  };
  const res = await call('Runware', API.runware, {
    method: 'POST',
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
    body: JSON.stringify([task]),
  }, c.timeoutMs);
  const body = await jsonOf('Runware', res);
  const errors = Array.isArray(body.errors) ? (body.errors as Record<string, unknown>[]) : [];
  if (errors.length) throw new ProviderError(`Runware turned the request down: ${c.clean(errors[0].message ?? errors[0].code)}`, 'rejected');
  if (!res.ok) throw new ProviderError(`Runware answered HTTP ${res.status}.`, kindFor(res.status));
  return taskUUID;
}

async function runwarePoll(taskUUID: string, c: Call): Promise<PollResult> {
  const res = await call('Runware', API.runware, {
    method: 'POST',
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
    body: JSON.stringify([{ taskType: 'getResponse', taskUUID }]),
  }, c.timeoutMs);
  const body = await jsonOf('Runware', res);
  const data = Array.isArray(body.data) ? (body.data as Record<string, unknown>[]) : [];
  const result = data.find((d) => d.taskUUID === taskUUID) ?? data[0];
  if (result && (result.status === 'error' || result.status === 'failed')) return { status: 'failed', error: 'Runware reports the generation failed.' };
  if (result && typeof result.audioURL === 'string') return { status: 'done', clips: [{ url: result.audioURL }] };
  const errors = Array.isArray(body.errors) ? (body.errors as Record<string, unknown>[]) : [];
  const message = String(errors[0]?.message ?? '');
  if (errors.length && !/pending|progress|processing|not.*(ready|found)/i.test(message)) {
    return { status: 'failed', error: `Runware: ${c.clean(message || errors[0].code)}` };
  }
  if (!res.ok && !errors.length) throw new ProviderError(`Runware answered HTTP ${res.status}.`, 'failed');
  return { status: 'running', stage: typeof result?.status === 'string' ? c.clean(result.status, 40) : 'processing' };
}

// ---- Mureka: upload the MP3, start track/generate, poll song/query. ----

async function murekaSubmit(model: MurekaModel, input: Prepared, c: Call): Promise<string> {
  const form = new FormData();
  form.append('purpose', 'audio');
  form.append('file', new Blob([input.mp3 as Uint8Array<ArrayBuffer>], { type: 'audio/mpeg' }), 'osmd-score.mp3');
  const up = await call('Mureka', API.murekaUpload, { method: 'POST', headers: bearer(c.key), body: form }, c.timeoutMs);
  const uploaded = await jsonOf('Mureka', up);
  if (!up.ok) throw new ProviderError(`Mureka turned the upload down (HTTP ${up.status}).`, kindFor(up.status));
  const uploadId = String(uploaded.id ?? '');
  // An upload alone costs nothing: a missing id here is still free.
  if (!TASK_ID.test(uploadId)) throw new ProviderError('Mureka answered the upload without an id.', 'rejected');

  const gen = await call('Mureka', API.murekaGenerate, {
    method: 'POST',
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
    body: JSON.stringify({ generate_type: model.generateType, prompt: BACKING_PROMPT, upload_audio_id: uploadId }),
  }, c.timeoutMs);
  const task = await jsonOf('Mureka', gen);
  if (!gen.ok) throw new ProviderError(`Mureka turned the request down (HTTP ${gen.status}).`, kindFor(gen.status));
  const id = String(task.id ?? '');
  if (!TASK_ID.test(id)) throw new ProviderError('Mureka answered without a task id.', 'failed');
  return id;
}

async function murekaPoll(id: string, c: Call): Promise<PollResult> {
  const res = await call('Mureka', API.murekaQuery + encodeURIComponent(id), { method: 'GET', headers: bearer(c.key) }, c.timeoutMs);
  const task = await jsonOf('Mureka', res);
  if (!res.ok) throw new ProviderError(`Mureka answered HTTP ${res.status}.`, 'failed');
  const status = String(task.status ?? '');
  if (status === 'succeeded') {
    const choices = Array.isArray(task.choices) ? (task.choices as Record<string, unknown>[]) : [];
    const clips = choices
      .filter((ch) => typeof ch.url === 'string')
      .map((ch) => ({ url: ch.url as string, seconds: typeof ch.duration === 'number' ? ch.duration / 1000 : undefined }));
    return clips.length ? { status: 'done', clips } : { status: 'failed', error: 'Mureka finished without an audio file.' };
  }
  if (['failed', 'timeouted', 'cancelled'].includes(status)) {
    return { status: 'failed', error: `Mureka: ${status}${task.failed_reason ? `, ${c.clean(task.failed_reason)}` : ''}` };
  }
  return { status: 'running', stage: c.clean(status || 'queued', 40) };
}

// ---- kie.ai (Suno): upload the MP3 (base64), start the task, poll record-info. ----

/** kie.ai answers HTTP 200 with its real outcome in `code` (200 = fine; a 4xx code is a refusal). */
async function kieEnvelope(res: Response, c: Call): Promise<Record<string, unknown>> {
  const body = await jsonOf('kie.ai', res);
  if (body.code !== undefined && body.code !== 200) {
    const code = Number(body.code);
    throw new ProviderError(`kie.ai answered code ${c.clean(body.code, 8)}: ${c.clean(body.msg)}`, Number.isFinite(code) ? kindFor(code) : 'failed');
  }
  if (!res.ok) throw new ProviderError(`kie.ai answered HTTP ${res.status}.`, kindFor(res.status));
  return body;
}

async function kieSubmit(model: KieModel, input: Prepared, c: Call): Promise<string> {
  const up = await call('kie.ai', API.kieUpload, {
    method: 'POST',
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
    body: JSON.stringify({ base64Data: input.dataUri, uploadPath: 'osmd-ai-demo', fileName: 'osmd-export.mp3' }),
  }, c.timeoutMs);
  const uploaded = await kieEnvelope(up, c);
  const data = (uploaded.data ?? {}) as Record<string, unknown>;
  const uploadUrl = String(data.downloadUrl ?? data.fileUrl ?? '');
  // An upload alone costs nothing: an unusable answer here is still free.
  if (!/^https:\/\/[^\s]{1,2000}$/.test(uploadUrl)) throw new ProviderError('kie.ai answered the upload without a file address.', 'rejected');

  const task: Record<string, unknown> =
    model.task === 'add-instrumental'
      ? { title: KIE_TITLE, tags: model.tags ?? BACKING_PROMPT, negativeTags: model.negativeTags ?? 'vocals, choir, singing' }
      : { customMode: true, instrumental: true, style: BACKING_PROMPT, title: KIE_TITLE };
  Object.assign(task, { model: model.model, callBackUrl: KIE_CALLBACK, uploadUrl });
  if (model.styleWeight !== undefined) task.styleWeight = model.styleWeight;
  if (model.weirdnessConstraint !== undefined) task.weirdnessConstraint = model.weirdnessConstraint;
  if (model.audioWeight !== undefined) task.audioWeight = model.audioWeight;

  const gen = await call('kie.ai', API.kieGenerate + model.task, {
    method: 'POST',
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  }, c.timeoutMs);
  const started = await kieEnvelope(gen, c);
  const taskId = String(((started.data ?? {}) as Record<string, unknown>).taskId ?? '');
  if (!TASK_ID.test(taskId)) throw new ProviderError('kie.ai answered without a task id.', 'failed');
  return taskId;
}

const KIE_FAILED = ['CREATE_TASK_FAILED', 'GENERATE_AUDIO_FAILED', 'SENSITIVE_WORD_ERROR'];

async function kiePoll(taskId: string, c: Call): Promise<PollResult> {
  const res = await call('kie.ai', `${API.kieRecord}?taskId=${encodeURIComponent(taskId)}`, {
    method: 'GET',
    // kie.ai's own 401 message asks for the Content-Type even on GET.
    headers: { ...bearer(c.key), 'Content-Type': 'application/json' },
  }, c.timeoutMs);
  const body = await kieEnvelope(res, c);
  const data = (body.data ?? {}) as Record<string, unknown>;
  const status = String(data.status ?? 'PENDING');
  const response = (data.response ?? {}) as Record<string, unknown>;
  const suno = Array.isArray(response.sunoData) ? (response.sunoData as Record<string, unknown>[]) : [];
  // CALLBACK_EXCEPTION: the audio exists, only the (placeholder) webhook failed.
  const done = status === 'SUCCESS' || status === 'CALLBACK_EXCEPTION';
  if (done && suno.length) {
    const clips = suno
      .map((s) => ({ url: String(s.audioUrl || s.streamAudioUrl || ''), seconds: typeof s.duration === 'number' ? s.duration : undefined }))
      .filter((clip) => clip.url);
    if (clips.length) return { status: 'done', clips };
  }
  if (done || KIE_FAILED.includes(status)) {
    return { status: 'failed', error: `kie.ai: ${c.clean(status, 40)}${data.errorMessage ? `, ${c.clean(data.errorMessage)}` : ''}` };
  }
  return { status: 'running', stage: c.clean(status, 40) };
}

// ---- The two calls the route makes. ----

export function submit(model: AiModel, input: Prepared, settings: MusicSettings, c: Call): Promise<string> {
  if (model.provider === 'runware') return runwareSubmit(model, input, settings, c);
  if (model.provider === 'mureka') return murekaSubmit(model, input, c);
  return kieSubmit(model, input, c);
}

export function poll(provider: Provider, task: string, c: Call): Promise<PollResult> {
  if (!TASK_ID.test(task)) return Promise.resolve({ status: 'failed', error: 'Unusable task id.' });
  if (provider === 'runware') return runwarePoll(task, c);
  if (provider === 'mureka') return murekaPoll(task, c);
  return kiePoll(task, c);
}
