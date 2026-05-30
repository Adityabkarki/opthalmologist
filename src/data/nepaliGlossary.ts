export interface GlossaryEntry {
  term: string
  meaningEn: string
  likelyConditions: string[]
  layerHint?: string
}

export const NEPALI_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'parda / पर्दा',
    meaningEn: 'Curtain or shadow across vision — classic for retinal detachment',
    likelyConditions: ['retinal-detachment'],
    layerHint: 'retina',
  },
  {
    term: 'nani / नानी',
    meaningEn: 'Colloquial for eye or vision problem; clarify symptoms',
    likelyConditions: [],
  },
  {
    term: 'jholyo / झोल्यो',
    meaningEn: 'Blurry or watery vision — diabetes, cataract, refractive error',
    likelyConditions: ['diabetic-retinopathy', 'cataract'],
  },
  {
    term: 'udne kamila / उड्ने कमिला',
    meaningEn: 'Floaters — vitreous changes, detachment warning if sudden',
    likelyConditions: ['retinal-detachment', 'diabetic-retinopathy'],
    layerHint: 'vitreous',
  },
  {
    term: 'dhulo / धुलो',
    meaningEn: 'Dusty or cloudy vision — often cataract',
    likelyConditions: ['cataract'],
    layerHint: 'lens',
  },
  {
    term: 'diabetes le garda / मधुमेहले गर्दा',
    meaningEn: 'Caused by diabetes — screen for diabetic retinopathy',
    likelyConditions: ['diabetic-retinopathy'],
    layerHint: 'retina',
  },
  {
    term: 'pressure / प्रेशर',
    meaningEn: 'Eye pressure — glaucoma risk',
    likelyConditions: ['glaucoma'],
    layerHint: 'opticNerve',
  },
  {
    term: 'chamkilo gham / चम्किलो घाम',
    meaningEn: 'Glare — cataract, corneal disease, refractive error',
    likelyConditions: ['cataract'],
    layerHint: 'lens',
  },
]
