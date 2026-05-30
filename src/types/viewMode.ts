/** How the eye is displayed for teaching */
export type EyeViewMode = 'whole' | 'transparent' | 'cutaway'

export const VIEW_MODE_LABELS: Record<
  EyeViewMode,
  { en: string; ne: string; hint: string; hintNe: string }
> = {
  whole: {
    en: 'Whole eye',
    ne: 'पूरै आँखा',
    hint: 'Full eye as patients see it',
    hintNe: 'बिरामीले देखेको पूरै आँखा',
  },
  transparent: {
    en: 'Peel / X-ray',
    ne: 'तह खोल्ने',
    hint: 'Outer layers split apart and fade — best for explaining',
    hintNe: 'बाहिरका तह अलग देखिन्छ — बिरामीलाई व्याख्या गर्दा राम्रो',
  },
  cutaway: {
    en: 'Side cut',
    ne: 'काट',
    hint: 'Anatomy-book slice through the eye',
    hintNe: 'पुस्तक जस्तो काटेर भित्र देखाउने',
  },
}
