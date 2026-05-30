import { useMemo, useRef, useEffect, useId } from 'react'
import { NEPALI_GLOSSARY } from '../data/nepaliGlossary'
import { EXAMPLE_COMPLAINTS } from '../data/exampleComplaints'

interface ComplaintFieldProps {
  value: string
  onChange: (value: string) => void
  showNepali: boolean
  disabled?: boolean
}

function detectTerms(text: string) {
  const lower = text.toLowerCase()
  return NEPALI_GLOSSARY.filter((g) => {
    const keys = g.term.split('/').map((s) => s.trim().toLowerCase())
    return keys.some((k) => k.length >= 3 && lower.includes(k))
  })
}

export function ComplaintField({
  value,
  onChange,
  showNepali,
  disabled,
}: ComplaintFieldProps) {
  const id = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const detected = useMemo(() => detectTerms(value), [value])

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [value])

  function insertPhrase(text: string) {
    onChange(value.trim() ? `${value.trim()}. ${text}` : text)
    textareaRef.current?.focus()
  }

  function insertTerm(term: string) {
    const t = term.trim()
    if (!value.toLowerCase().includes(t.toLowerCase())) {
      onChange(value.trim() ? `${value.trim()}, ${t}` : t)
    }
    textareaRef.current?.focus()
  }

  const placeholder = showNepali
    ? 'बिरामीले भनेको शब्दशः लेख्नुहोस् — जस्तै: पर्दा देख्छु, मधुमेहले गर्दा धमिलो, उड्ने कमिला…'
    : 'Type exactly what the patient says — e.g. parda dekhchu, diabetes le garda dhilo, udne kamila…'

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-950/60 overflow-hidden focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/30 transition-shadow">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-800/80 bg-slate-900/40">
        <label htmlFor={id} className="flex items-center gap-2 min-w-0">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-950 text-cyan-400 text-sm"
            aria-hidden
          >
            👤
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-medium text-slate-200 truncate">
              {showNepali ? 'बिरामीको शिकायत' : 'Patient complaint'}
            </span>
            <span className="block text-[11px] text-slate-500 truncate">
              {showNepali
                ? 'नेपाली वा अंग्रेजी — जस्तो सुन्नुभएको'
                : 'Nepali or English — as spoken in clinic'}
            </span>
          </span>
        </label>
        {value.trim() && (
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={disabled}
            className="shrink-0 text-[11px] px-2 py-1 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
          >
            {showNepali ? 'मेट्नुहोस्' : 'Clear'}
          </button>
        )}
      </div>

      <div className="px-3 pt-2">
        <textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          disabled={disabled}
          aria-describedby={`${id}-hint ${id}-terms`}
          className="w-full min-h-[72px] max-h-40 bg-transparent text-sm text-slate-100 placeholder:text-slate-600 leading-relaxed resize-none focus:outline-none disabled:opacity-50"
        />
        <p id={`${id}-hint`} className="text-[10px] text-slate-600 pb-2">
          {showNepali
            ? 'शब्द थिच्नुहोस् वा तल उदाहरण छान्नुहोस् · Ctrl+Enter पठाउन'
            : 'Tap a term below or pick an example · Ctrl+Enter to send'}
        </p>
      </div>

      <div className="px-3 pb-2 space-y-2 border-t border-slate-800/60 pt-2">
        <p className="text-[10px] uppercase tracking-wider text-slate-600 font-medium">
          {showNepali ? 'सामान्य शब्द' : 'Common terms'}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {NEPALI_GLOSSARY.map((g) => {
            const label = g.term.split('/')[0].trim()
            const active = value.toLowerCase().includes(label.toLowerCase())
            return (
              <button
                key={g.term}
                type="button"
                disabled={disabled}
                onClick={() => insertTerm(label)}
                title={g.meaningEn}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                  active
                    ? 'bg-cyan-900/50 border-cyan-600/60 text-cyan-200'
                    : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-3 pb-3 space-y-1.5 border-t border-slate-800/60 pt-2">
        <p className="text-[10px] uppercase tracking-wider text-slate-600 font-medium">
          {showNepali ? 'उदाहरण वाक्य' : 'Example phrases'}
        </p>
        <div className="flex flex-col gap-1 max-h-24 sm:max-h-32 overflow-y-auto">
          {EXAMPLE_COMPLAINTS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              disabled={disabled}
              onClick={() => insertPhrase(showNepali ? ex.textNe : ex.textEn)}
              className="text-left text-xs px-2.5 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-slate-600 text-slate-400 hover:text-slate-200 transition-colors leading-snug"
            >
              {showNepali ? ex.textNe : ex.textEn}
            </button>
          ))}
        </div>
      </div>

      {detected.length > 0 && (
        <div
          id={`${id}-terms`}
          className="px-3 py-2 bg-cyan-950/30 border-t border-cyan-900/40 space-y-1"
        >
          <p className="text-[10px] font-medium text-cyan-500/90 uppercase tracking-wide">
            {showNepali ? 'पहिचान भएका शब्द' : 'Recognized terms'}
          </p>
          {detected.map((g) => (
            <p key={g.term} className="text-xs text-slate-400 leading-snug">
              <span className="text-cyan-300/90 font-medium">{g.term.split('/')[0].trim()}</span>
              <span className="text-slate-600"> — </span>
              {g.meaningEn}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
