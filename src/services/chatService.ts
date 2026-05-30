import { EYE_CONDITIONS, type EyeCondition } from '../data/conditions'
import { NEPALI_GLOSSARY } from '../data/nepaliGlossary'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export interface DiagnosisSuggestion {
  condition: EyeCondition
  confidence: number
  matchedTerms: string[]
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\w\s\u0900-\u097F]/g, ' ')
}

function scoreCondition(
  condition: EyeCondition,
  combined: string,
): { score: number; matched: string[] } {
  const matched: string[] = []
  let score = 0
  const terms = [
    ...condition.patientTerms,
    ...condition.symptomsEn,
    ...condition.symptomsNe,
    condition.nameEn.toLowerCase(),
    condition.nameNe,
    condition.id.replace(/-/g, ' '),
  ]

  for (const term of terms) {
    const t = normalize(term)
    if (t.length < 2) continue
    const words = t.split(/\s+/).filter((w) => w.length >= 2)
    const hit =
      combined.includes(t) ||
      words.some((w) => combined.includes(w))
    if (hit) {
      score += t.length > 8 ? 3 : 2
      matched.push(term)
    }
  }

  for (const entry of NEPALI_GLOSSARY) {
    if (!entry.likelyConditions.includes(condition.id)) continue
    const t = normalize(entry.term.split('/')[0].trim())
    if (combined.includes(t)) {
      score += 4
      matched.push(entry.term)
    }
  }

  return { score, matched }
}

export function analyzeInput(
  patientComplaint: string,
  doctorNotes: string,
): DiagnosisSuggestion[] {
  const combined = normalize(`${patientComplaint} ${doctorNotes}`)

  const suggestions = EYE_CONDITIONS.map((condition) => {
    const { score, matched } = scoreCondition(condition, combined)
    return {
      condition,
      confidence: Math.min(95, score * 12 + (matched.length > 0 ? 10 : 0)),
      matchedTerms: [...new Set(matched)],
    }
  })
    .filter((s) => s.confidence > 15)
    .sort((a, b) => b.confidence - a.confidence)

  return suggestions.slice(0, 3)
}

function formatTreatmentPlan(condition: EyeCondition): string {
  const lines = condition.treatments.map(
    (t) =>
      `• ${t.nameEn} (${t.nameNe}) — ${t.noteEn}`,
  )
  return lines.join('\n')
}

export function buildAssistantReply(
  patientComplaint: string,
  doctorNotes: string,
): string {
  const suggestions = analyzeInput(patientComplaint, doctorNotes)
  const glossaryHits = NEPALI_GLOSSARY.filter((g) => {
    const t = normalize(g.term.split('/')[0].trim())
    return normalize(patientComplaint).includes(t)
  })

  if (!patientComplaint.trim() && !doctorNotes.trim()) {
    return 'Enter the patient complaint (including Nepali terms like parda, jholyo) and your working diagnosis or findings. I will suggest likely conditions and treatments for discussion — not a replacement for clinical judgment.'
  }

  const parts: string[] = []

  if (glossaryHits.length > 0) {
    parts.push(
      '**Patient language decoded:**\n' +
        glossaryHits
          .map((g) => `• *${g.term}*: ${g.meaningEn}`)
          .join('\n'),
    )
  }

  if (suggestions.length === 0) {
    parts.push(
      '**No strong match** in the built-in knowledge base. Consider: refractive error, conjunctivitis, uveitis, or refer for imaging (OCT, fundus photo). Add more symptoms or select a condition manually on the simulator.',
    )
    return parts.join('\n\n')
  }

  const top = suggestions[0]
  parts.push(
    `**Most likely: ${top.condition.nameEn}** (${top.condition.nameNe}) — ~${top.confidence}% keyword match\n\n` +
      `**Explain to patient:** ${top.condition.explanationEn}\n\n` +
      `*(Nepali)* ${top.condition.explanationNe}\n\n` +
      `**Affected layers:** ${top.condition.affectedLayers.join(', ')}\n\n` +
      `**Treatment options to discuss:**\n${formatTreatmentPlan(top.condition)}`,
  )

  if (suggestions.length > 1) {
    parts.push(
      '**Also consider:**\n' +
        suggestions
          .slice(1)
          .map(
            (s) =>
              `• ${s.condition.nameEn} (${s.confidence}%) — layers: ${s.condition.affectedLayers.join(', ')}`,
          )
          .join('\n'),
    )
  }

  parts.push(
    '\n---\n*Educational aid only. Confirm with examination, IOP, slit-lamp, dilated fundus exam, and investigations as indicated.*',
  )

  return parts.join('\n\n')
}

export async function askWithOptionalAI(
  patientComplaint: string,
  doctorNotes: string,
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined

  if (!apiKey?.trim()) {
    return buildAssistantReply(patientComplaint, doctorNotes)
  }

  const localContext = buildAssistantReply(patientComplaint, doctorNotes)

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are an ophthalmology teaching assistant for doctors in Nepal. Use simple language for patient explanations in English and Nepali. Never replace clinical examination. Reference eye layers when explaining.',
          },
          {
            role: 'user',
            content: `Patient complaint: ${patientComplaint}\nDoctor notes/diagnosis: ${doctorNotes}\n\nLocal knowledge base hints:\n${localContext}`,
          },
        ],
        max_tokens: 800,
      }),
    })

    if (!res.ok) throw new Error('API error')
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[]
    }
    return data.choices?.[0]?.message?.content ?? localContext
  } catch {
    return localContext + '\n\n*(AI API unavailable — showing offline analysis.)*'
  }
}
