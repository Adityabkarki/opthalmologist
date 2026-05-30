export type EyeLayerId =
  | 'cornea'
  | 'iris'
  | 'lens'
  | 'vitreous'
  | 'retina'
  | 'choroid'
  | 'opticNerve'

export interface EyeLayer {
  id: EyeLayerId
  nameEn: string
  nameNe: string
  descriptionEn: string
  descriptionNe: string
  radius: number
  color: string
  opacity: number
  peelDistance: number
  order: number
}

export const EYE_LAYERS: EyeLayer[] = [
  {
    id: 'cornea',
    nameEn: 'Cornea',
    nameNe: 'कर्निया',
    descriptionEn: 'Clear front window of the eye; bends light.',
    descriptionNe: 'आँखाको अगाडिको पारदर्शी झिल्ली; प्रकाश मोड्छ।',
    radius: 1.0,
    color: '#7dd3fc',
    opacity: 0.35,
    peelDistance: 0.35,
    order: 0,
  },
  {
    id: 'iris',
    nameEn: 'Iris & Anterior Chamber',
    nameNe: 'आइरिस र अगाडिको कोठा',
    descriptionEn: 'Colored ring that controls pupil size and fluid in front of the lens.',
    descriptionNe: 'पुतलीको आकार नियन्त्रण गर्ने रंगीन झिल्ली।',
    radius: 0.92,
    color: '#6366f1',
    opacity: 0.55,
    peelDistance: 0.4,
    order: 1,
  },
  {
    id: 'lens',
    nameEn: 'Lens',
    nameNe: 'लेन्स',
    descriptionEn: 'Focuses images; cataract clouds this layer.',
    descriptionNe: 'छवि फोकस गर्छ; मोतियाबिन्दुले यहाँ धमिलो बनाउँछ।',
    radius: 0.78,
    color: '#fbbf24',
    opacity: 0.7,
    peelDistance: 0.45,
    order: 2,
  },
  {
    id: 'vitreous',
    nameEn: 'Vitreous Gel',
    nameNe: 'भिट्रियस जेल',
    descriptionEn: 'Jelly-like filling; floaters appear here.',
    descriptionNe: 'जेल जस्तो भित्रको भाग; उड्ने कमिला यहाँ देखिन्छ।',
    radius: 0.65,
    color: '#e2e8f0',
    opacity: 0.25,
    peelDistance: 0.5,
    order: 3,
  },
  {
    id: 'retina',
    nameEn: 'Retina',
    nameNe: 'रेटिना',
    descriptionEn: 'Light-sensitive film at the back; detachment feels like a curtain (parda).',
    descriptionNe: 'पछाडिको प्रकाश संवेदनशील झिल्ली; छुट्दा पर्दा (parda) जस्तो लाग्छ।',
    radius: 0.52,
    color: '#f87171',
    opacity: 0.85,
    peelDistance: 0.55,
    order: 4,
  },
  {
    id: 'choroid',
    nameEn: 'Choroid (Blood Supply)',
    nameNe: 'कोरोइड (रगतको आपूर्ति)',
    descriptionEn: 'Vascular layer feeding the retina; affected in many diseases.',
    descriptionNe: 'रेटिनालाई रगत दिने तह; धेरै रोगमा प्रभावित।',
    radius: 0.45,
    color: '#dc2626',
    opacity: 0.75,
    peelDistance: 0.6,
    order: 5,
  },
  {
    id: 'opticNerve',
    nameEn: 'Optic Nerve',
    nameNe: 'अप्टिक नर्व',
    descriptionEn: 'Cable to the brain; glaucoma damages this pathway.',
    descriptionNe: 'दिमागसँग जोड्ने तार; ग्लुकोमामा यहाँ क्षति हुन्छ।',
    radius: 0.12,
    color: '#fcd34d',
    opacity: 1,
    peelDistance: 0.7,
    order: 6,
  },
]
