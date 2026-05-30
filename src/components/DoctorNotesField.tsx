import { useRef, useEffect, useId } from 'react'

interface DoctorNotesFieldProps {
  value: string
  onChange: (value: string) => void
  showNepali: boolean
  disabled?: boolean
}

const QUICK_FINDINGS = [
  { en: 'VA reduced, fundus hemorrhages', ne: 'दृष्टि घटेको, रेटिनामा रगत' },
  { en: 'IOP elevated, cupping C/D 0.8', ne: 'प्रेशर बढी, कपिङ बढेको' },
  { en: 'Lens opacity ++, cataract', ne: 'लेन्स धमिलो, मोतियाबिन्दु' },
  { en: 'Shallow detachment suspect — urgent', ne: 'रेटिना छुट्ने शंका — तुरुन्त' },
]

export function DoctorNotesField({
  value,
  onChange,
  showNepali,
  disabled,
}: DoctorNotesFieldProps) {
  const id = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [value])

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-950/40 overflow-hidden focus-within:border-violet-500/40 focus-within:ring-1 focus-within:ring-violet-500/20 transition-shadow">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800/80">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-950 text-violet-400 text-sm"
          aria-hidden
        >
          🩺
        </span>
        <label htmlFor={id} className="min-w-0">
          <span className="block text-sm font-medium text-slate-200">
            {showNepali ? 'चिकित्सकको नोट' : 'Doctor findings'}
          </span>
          <span className="block text-[11px] text-slate-500">
            {showNepali ? 'VA, IOP, स्लिट-ल्याम्प, निदान' : 'VA, IOP, slit-lamp, working diagnosis'}
          </span>
        </label>
      </div>
      <div className="px-3 py-2">
        <textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            showNepali
              ? 'जस्तै: दृष्टि 6/60, IOP 28, रेटिनामा माइक्रोन्यूरिज्म…'
              : 'e.g. VA 6/60, IOP 28 mmHg, dot-blot hemorrhages, suspect NPDR…'
          }
          rows={2}
          disabled={disabled}
          className="w-full min-h-[52px] max-h-[120px] bg-transparent text-sm text-slate-100 placeholder:text-slate-600 leading-relaxed resize-none focus:outline-none disabled:opacity-50"
        />
        <div className="flex flex-wrap gap-1 mt-2">
          {QUICK_FINDINGS.map((f) => (
            <button
              key={f.en}
              type="button"
              disabled={disabled}
              onClick={() =>
                onChange(value.trim() ? `${value.trim()}; ${showNepali ? f.ne : f.en}` : showNepali ? f.ne : f.en)
              }
              className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-500 hover:text-violet-200 hover:bg-slate-800 border border-slate-700/80"
            >
              + {showNepali ? f.ne.slice(0, 28) + (f.ne.length > 28 ? '…' : '') : f.en.slice(0, 32) + '…'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
