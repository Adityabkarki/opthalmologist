import { useState } from 'react'
import { TreatmentPanel } from './TreatmentPanel'

interface TreatmentStripProps {
  conditionId: string | null
  showNepali: boolean
}

/** Compact collapsible treatment block — keeps the 3D viewport tall */
export function TreatmentStrip({ conditionId, showNepali }: TreatmentStripProps) {
  const [open, setOpen] = useState(false)
  const title = showNepali
    ? 'बिरामीलाई व्याख्या र उपचार'
    : 'Patient explanation & treatment'

  return (
    <div className="shrink-0 border-t border-slate-800/80 bg-slate-950/60">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-slate-800/40 transition-colors"
        aria-expanded={open}
      >
        <span className="text-xs font-medium text-slate-300 truncate">{title}</span>
        <span className="shrink-0 text-slate-500 text-xs" aria-hidden>
          {open ? '▲' : '▼'}
        </span>
      </button>
      {open && (
        <div className="max-h-[min(140px,22vh)] overflow-y-auto px-3 pb-3 text-sm border-t border-slate-800/60">
          <TreatmentPanel conditionId={conditionId} showNepali={showNepali} compact />
        </div>
      )}
    </div>
  )
}
