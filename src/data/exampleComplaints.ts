export interface ExampleComplaint {
  id: string
  textNe: string
  textEn: string
  tags: string[]
}

export const EXAMPLE_COMPLAINTS: ExampleComplaint[] = [
  {
    id: 'parda',
    textNe: 'एकछिनदेखि पर्दा जस्तो छायाँ देख्छु, बिस्तारै बढ्दै छ',
    textEn: 'Curtain-like shadow in my vision, slowly getting worse',
    tags: ['parda', 'retina'],
  },
  {
    id: 'diabetes',
    textNe: 'मधुमेह भएकोले आँखा धमिलो, उड्ने कमिला पनि देख्छु',
    textEn: 'Blurry vision and floaters since diabetes',
    tags: ['diabetes', 'jholyo'],
  },
  {
    id: 'cataract',
    textNe: 'धुलो जस्तो देखिन्छ, चम्किलो बत्तीमा घाँटा लाग्छ',
    textEn: 'Vision like dust, glare from bright lights',
    tags: ['dhulo', 'glare'],
  },
  {
    id: 'floaters-flash',
    textNe: 'अचानक धेरै उड्ने कमिला र चम्किलो फ्ल्यास देखेँ',
    textEn: 'Sudden many floaters and flashing lights',
    tags: ['urgent', 'retina'],
  },
  {
    id: 'side-vision',
    textNe: 'छेउको दृष्टि घट्दै छ, बिच ठीक छ जस्तो',
    textEn: 'Side vision fading, center seems okay',
    tags: ['glaucoma'],
  },
]
