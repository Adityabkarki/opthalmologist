import { useState, useRef, useEffect, useCallback } from 'react'
import {
  askWithOptionalAI,
  analyzeInput,
  type ChatMessage,
} from '../services/chatService'
import { ComplaintField } from './ComplaintField'
import { DoctorNotesField } from './DoctorNotesField'

interface ChatPanelProps {
  onConditionSuggested: (conditionId: string) => void
  showNepali: boolean
}

export function ChatPanel({ onConditionSuggested, showNepali }: ChatPanelProps) {
  const [patientComplaint, setPatientComplaint] = useState('')
  const [doctorNotes, setDoctorNotes] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content:
        'Describe what the patient says (Nepali or English: *parda*, *jholyo*, *diabetes le garda*) and your findings. I will suggest diagnoses, which layers are affected, and treatments to explain — for education only.',
      timestamp: Date.now(),
    },
  ])
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const canSubmit = patientComplaint.trim().length > 0 || doctorNotes.trim().length > 0

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault()
      if (!canSubmit || loading) return

      const userText = `**Patient:** ${patientComplaint || '(not entered)'}\n**Doctor:** ${doctorNotes || '(not entered)'}`
      const userMsg: ChatMessage = {
        id: String(Date.now()),
        role: 'user',
        content: userText,
        timestamp: Date.now(),
      }
      setMessages((m) => [...m, userMsg])
      setLoading(true)

      const reply = await askWithOptionalAI(patientComplaint, doctorNotes)
      setMessages((m) => [
        ...m,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          content: reply,
          timestamp: Date.now(),
        },
      ])
      setLoading(false)

      const suggestions = analyzeInput(patientComplaint, doctorNotes)
      if (suggestions[0]) {
        onConditionSuggested(suggestions[0].condition.id)
      }
    },
    [
      canSubmit,
      loading,
      patientComplaint,
      doctorNotes,
      onConditionSuggested,
    ],
  )

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        void handleSubmit()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleSubmit])

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 overflow-y-auto overscroll-contain space-y-3 mb-3 min-h-0">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-lg px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'bg-cyan-950/50 border border-cyan-800/40 ml-4'
                : 'bg-slate-800/80 border border-slate-700 mr-2'
            }`}
          >
            {msg.content.split('**').map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="text-cyan-200">
                  {part}
                </strong>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-cyan-500/80">
            <span className="inline-block h-3 w-3 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
            {showNepali ? 'विश्लेषण हुँदैछ…' : 'Analyzing…'}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="shrink-0 space-y-3 pt-1 border-t border-slate-800">
        <ComplaintField
          value={patientComplaint}
          onChange={setPatientComplaint}
          showNepali={showNepali}
          disabled={loading}
        />

        <DoctorNotesField
          value={doctorNotes}
          onChange={setDoctorNotes}
          showNepali={showNepali}
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading || !canSubmit}
          className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm transition-colors shadow-lg shadow-cyan-900/25"
        >
          {loading
            ? showNepali
              ? 'प्रतीक्षा गर्नुहोस्…'
              : 'Please wait…'
            : showNepali
              ? 'विश्लेषण गर्नुहोस्'
              : 'Analyze & suggest plan'}
        </button>
        {!canSubmit && (
          <p className="text-center text-[10px] text-slate-600">
            {showNepali
              ? 'कम्तीमा एउटा क्षेत्र भर्नुहोस्'
              : 'Enter at least patient complaint or doctor notes'}
          </p>
        )}
      </form>
    </div>
  )
}
