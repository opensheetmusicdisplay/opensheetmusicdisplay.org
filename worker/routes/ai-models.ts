/**
 * The models the AI accompaniment demo offers, with every parameter that goes to a provider
 * fixed here, on the server. The browser names a model by `id` and nothing else about it: it
 * cannot pick another provider model, prompt, strength or step count. The demo page
 * (src/pages/demos/ai-accompaniment/) builds its menu from this list at build time.
 *
 * Ported from the WordPress demo's model list, in its order: first is the default.
 */

export type Provider = 'runware' | 'mureka' | 'kie';

interface Base {
  id: string;
  label: string;
  provider: Provider;
  /** How long a generation usually takes, for the page. */
  wait: string;
}
export interface RunwareModel extends Base {
  provider: 'runware';
  model: string;
  strength: number;
  steps: number;
}
export interface MurekaModel extends Base {
  provider: 'mureka';
  generateType: 'Instrumental' | 'Drums';
}
export interface KieModel extends Base {
  provider: 'kie';
  task: 'add-instrumental' | 'upload-cover';
  model: string;
  tags?: string;
  negativeTags?: string;
  styleWeight?: number;
  weirdnessConstraint?: number;
  audioWeight?: number;
}
export type AiModel = RunwareModel | MurekaModel | KieModel;

/** The backing-track prompt the WordPress demo sent (Mureka prompt, Runware positivePrompt, Suno cover style). */
export const BACKING_PROMPT =
  'backing track, play-along accompaniment, rhythm section only: simple drum kit, steady ' +
  'straight quarter-note groove, electric bass playing root notes, sustained block piano ' +
  'chords, metronomic, quantized, repetitive, minimal, soft pop ballad, beginner piano ' +
  'exercise accompaniment, starts immediately on the downbeat, consistent from first bar to last';

/** Suno needs a title; a fixed one, so nothing from the visitor's file goes to kie.ai. */
export const KIE_TITLE = 'Practice backing track';

/** Suno insists on a webhook; the demo polls instead, so this is a placeholder on the RFC 2606 example domain. */
export const KIE_CALLBACK = 'https://example.com/osmd-kie-suno-callback';

export const AI_MODELS: readonly AiModel[] = [
  {
    id: 'kie-suno-instr',
    label: 'Suno V5.5 add-instrumental (kie.ai)',
    provider: 'kie',
    wait: '2 to 5 minutes',
    task: 'add-instrumental',
    model: 'V5_5',
    tags: 'dramatic strings, multiple guitars, dramatic drums, driving beat from the first second, immediate energetic start, cold ending',
    negativeTags: 'melody, chords, slow intro, fade-in, ambient buildup, fade-out, outro',
    styleWeight: 1,
    weirdnessConstraint: 0,
    audioWeight: 1,
  },
  { id: 'kie-suno', label: 'Suno V5 cover (kie.ai)', provider: 'kie', wait: '1 to 3 minutes', task: 'upload-cover', model: 'V5' },
  { id: 'ace-xl-turbo', label: 'ACE-Step 1.5 XL-Turbo cover (Runware)', provider: 'runware', wait: 'under a minute', model: 'runware:ace-step@v1.5-xl-turbo', strength: 0.8, steps: 10 },
  { id: 'ace-turbo', label: 'ACE-Step 1.5 Turbo cover (Runware)', provider: 'runware', wait: 'under a minute', model: 'runware:ace-step@v1.5-turbo', strength: 0.8, steps: 10 },
  { id: 'ace-xl-turbo-soft', label: 'ACE-Step 1.5 XL-Turbo cover, softer (Runware)', provider: 'runware', wait: 'under a minute', model: 'runware:ace-step@v1.5-xl-turbo', strength: 0.65, steps: 10 },
  { id: 'mureka-drums', label: 'Mureka drums stem', provider: 'mureka', wait: 'about a minute', generateType: 'Drums' },
  { id: 'ace-xl-sft', label: 'ACE-Step 1.5 XL-SFT cover (Runware)', provider: 'runware', wait: 'about a minute', model: 'runware:ace-step@v1.5-xl-sft', strength: 0.8, steps: 50 },
  { id: 'mureka-instrumental', label: 'Mureka instrumental', provider: 'mureka', wait: 'about a minute', generateType: 'Instrumental' },
];

export const modelById = (id: string): AiModel | undefined => AI_MODELS.find((m) => m.id === id);

/** The secret each provider's key lives in. */
export const KEY_SECRET: Record<Provider, 'RUNWARE_API_KEY' | 'MUREKA_API_KEY' | 'KIE_API_KEY'> = {
  runware: 'RUNWARE_API_KEY',
  mureka: 'MUREKA_API_KEY',
  kie: 'KIE_API_KEY',
};

/** The provider names as the page and the error messages say them. */
export const PROVIDER_NAME: Record<Provider, string> = { runware: 'Runware', mureka: 'Mureka', kie: 'kie.ai' };
