import type { EyeLayerId } from './eyeLayers'

export type TreatmentType =
  | 'medication'
  | 'injection'
  | 'laser'
  | 'surgery'
  | 'lifestyle'
  | 'monitoring'

export interface Treatment {
  type: TreatmentType
  nameEn: string
  nameNe: string
  noteEn: string
  noteNe: string
}

export interface EyeCondition {
  id: string
  nameEn: string
  nameNe: string
  affectedLayers: EyeLayerId[]
  patientTerms: string[]
  symptomsEn: string[]
  symptomsNe: string[]
  explanationEn: string
  explanationNe: string
  treatments: Treatment[]
}

export const EYE_CONDITIONS: EyeCondition[] = [
  {
    id: 'diabetic-retinopathy',
    nameEn: 'Diabetic Retinopathy',
    nameNe: 'मधुमेहजन्य रेटिनोप्याथी',
    affectedLayers: ['retina', 'choroid', 'vitreous'],
    patientTerms: ['diabetes', 'मधुमेह', 'sugar', 'चिनी', 'jholyo', 'झोल्यो'],
    symptomsEn: [
      'blurred vision',
      'floaters',
      'dark spots',
      'difficulty reading',
    ],
    symptomsNe: ['धमिलो दृष्टि', 'उड्ने कमिला', 'कालो थोप्ला'],
    explanationEn:
      'High blood sugar damages tiny retinal blood vessels, causing leaks and swelling. Patients may say "diabetes le garda bhako" — the problem is inside the retina, not the front of the eye.',
    explanationNe:
      'चिनी बढ्दा रेटिनाका साना रगतनली बिग्रिन्छ। बिरामीले "मधुमेहले गर्दा भएको" भन्छन् — समस्या आँखाको भित्रको रेटिनामा छ।',
    treatments: [
      {
        type: 'lifestyle',
        nameEn: 'Blood sugar & BP control',
        nameNe: 'चिनी र रक्तचाप नियन्त्रण',
        noteEn: 'Foundation of slowing progression.',
        noteNe: 'अगाडि बढ्न रोक्नको आधार।',
      },
      {
        type: 'injection',
        nameEn: 'Anti-VEGF injections',
        nameNe: 'एन्टि-VEGF इन्जेक्सन',
        noteEn: 'Reduces swelling and abnormal vessels.',
        noteNe: 'सुजन र असामान्य नली घटाउँछ।',
      },
      {
        type: 'laser',
        nameEn: 'Pan-retinal photocoagulation (PRP)',
        nameNe: 'लेजर (PRP)',
        noteEn: 'Seals leaking vessels in advanced disease.',
        noteNe: 'अग्रगामी अवस्थामा चुहिने नली बन्द।',
      },
      {
        type: 'surgery',
        nameEn: 'Vitrectomy',
        nameNe: 'भिट्रेक्टोमी',
        noteEn: 'If vitreous hemorrhage or traction.',
        noteNe: 'भिट्रियसमा रगत वा तान भए।',
      },
    ],
  },
  {
    id: 'cataract',
    nameEn: 'Cataract',
    nameNe: 'मोतियाबिन्दु',
    affectedLayers: ['lens'],
    patientTerms: ['dhulo', 'धुलो', 'cloudy', 'white patch', 'nani dhilo'],
    symptomsEn: ['gradual blur', 'glare', 'faded colors', 'frequent glass change'],
    symptomsNe: ['बिस्तारै धमिलो', 'चम्किलो प्रकाशमा घाँटा', 'रंग फिक्का'],
    explanationEn:
      'The lens becomes cloudy like a dirty window. Vision cannot be fixed with glasses alone once advanced.',
    explanationNe:
      'लेन्स धमिलो हुन्छ — मैलो झ्याल जस्तै। अगाडि बढेपछि चस्माले मात्र सुधार हुँदैन।',
    treatments: [
      {
        type: 'surgery',
        nameEn: 'Phacoemulsification + IOL',
        nameNe: 'मोतियाबिन्दु शल्यक्रिया + IOL',
        noteEn: 'Most common cure; outpatient procedure.',
        noteNe: 'सबैभन्दा सामान्य उपचार; एक दिनको प्रक्रिया।',
      },
      {
        type: 'monitoring',
        nameEn: 'Observation if mild',
        nameNe: 'हल्का भए अवलोकन',
        noteEn: 'Surgery when vision affects daily life.',
        noteNe: 'दैनिक जीवनमा असर पर्दा शल्यक्रिया।',
      },
    ],
  },
  {
    id: 'glaucoma',
    nameEn: 'Glaucoma',
    nameNe: 'ग्लुकोमा',
    affectedLayers: ['iris', 'opticNerve'],
    patientTerms: ['pressure', 'प्रेशर', 'tunnel vision', 'side vision loss'],
    symptomsEn: [
      'peripheral vision loss',
      'halos around lights',
      'often painless until late',
    ],
    symptomsNe: ['छेउको दृष्टि घट्ने', 'प्रकाश वरिपरि घाँटा', 'धेरै पीडा बिनै'],
    explanationEn:
      'Fluid pressure damages the optic nerve over time — a silent thief of side vision.',
    explanationNe:
      'तरल पदार्थको प्रेशरले अप्टिक नर्व बिगार्छ — छेउको दृष्टि चोरी गर्छ।',
    treatments: [
      {
        type: 'medication',
        nameEn: 'Eye drops (prostaglandins, beta-blockers)',
        nameNe: 'आँखाका औषधि थोपा',
        noteEn: 'First-line to lower pressure.',
        noteNe: 'प्रेशर घटाउने पहिलो उपाय।',
      },
      {
        type: 'laser',
        nameEn: 'SLT / iridotomy',
        nameNe: 'लेजर',
        noteEn: 'Improves fluid drainage.',
        noteNe: 'तरल निकास सुधार।',
      },
      {
        type: 'surgery',
        nameEn: 'Trabeculectomy / MIGS',
        nameNe: 'शल्यक्रिया',
        noteEn: 'When drops insufficient.',
        noteNe: 'थोपाले पुग्दा नभए।',
      },
    ],
  },
  {
    id: 'retinal-detachment',
    nameEn: 'Retinal Detachment',
    nameNe: 'रेटिना छुट्ने',
    affectedLayers: ['retina', 'vitreous'],
    patientTerms: ['parda', 'पर्दा', 'curtain', 'nani', 'झ्याल', 'shadow'],
    symptomsEn: [
      'sudden curtain or shadow',
      'flashes',
      'many new floaters',
      'vision loss in one area',
    ],
    symptomsNe: [
      'अचानक पर्दा वा छायाँ',
      'चम्किलो फ्ल्यास',
      'धेरै उड्ने कमिला',
    ],
    explanationEn:
      'When patients say "parda" or "curtain," the retina peels away from the wall — an emergency.',
    explanationNe:
      '"पर्दा" भन्नु भनेको रेटिना पर्खालबाट छुट्नु — आपतकालीन अवस्था।',
    treatments: [
      {
        type: 'surgery',
        nameEn: 'Pars plana vitrectomy / scleral buckle',
        nameNe: 'भिट्रेक्टोमी / स्क्लेरल बकल',
        noteEn: 'Urgent surgery to reattach retina.',
        noteNe: 'रेटिना जोड्न तुरुन्त शल्यक्रिया।',
      },
      {
        type: 'laser',
        nameEn: 'Barrier laser if small tear',
        nameNe: 'लेजर (सानो चिरा)',
        noteEn: 'Before full detachment.',
        noteNe: 'पूर्ण छुट्नु अघि।',
      },
    ],
  },
  {
    id: 'amd',
    nameEn: 'Age-related Macular Degeneration',
    nameNe: 'म्याकुलर डिजेनेरेसन',
    affectedLayers: ['retina', 'choroid'],
    patientTerms: ['center blur', 'बिच धमिलो', 'straight lines bent', 'रेखा बाङ्गो'],
    symptomsEn: ['central blur', 'metamorphopsia', 'difficulty recognizing faces'],
    symptomsNe: ['बिचको दृष्टि धमिलो', 'सीधा रेखा बाङ्गो'],
    explanationEn:
      'The macula (central retina) degenerates — reading and faces are affected first.',
    explanationNe:
      'बिचको रेटिना (म्याकुला) बिग्रिन्छ — पढ्न र अनुहार चिन्न गाह्रो।',
    treatments: [
      {
        type: 'injection',
        nameEn: 'Anti-VEGF for wet AMD',
        nameNe: 'एन्टि-VEGF (गिलो AMD)',
        noteEn: 'Slows abnormal vessel growth.',
        noteNe: 'असामान्य नली बढारो घटाउँछ।',
      },
      {
        type: 'lifestyle',
        nameEn: 'AREDS2 supplements (dry AMD)',
        nameNe: 'भिटामिन (सुख्खा AMD)',
        noteEn: 'May slow progression in some patients.',
        noteNe: 'केही बिरामीमा बिस्तारै बढ्न रोक्न सक्छ।',
      },
      {
        type: 'monitoring',
        nameEn: 'Amsler grid home monitoring',
        nameNe: 'घरमा एम्स्लर ग्रिड',
        noteEn: 'Detect early distortion.',
        noteNe: 'बाङ्गोपन चाँडै थाहा पाउन।',
      },
    ],
  },
]

export const TREATMENT_ICONS: Record<TreatmentType, string> = {
  medication: '💊',
  injection: '💉',
  laser: '✨',
  surgery: '🔬',
  lifestyle: '🥗',
  monitoring: '👁️',
}
