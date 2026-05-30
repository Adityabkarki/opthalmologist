import { EYE_CONDITIONS, TREATMENT_ICONS } from '../data/conditions'
import { EYE_LAYERS } from '../data/eyeLayers'

interface TreatmentPanelProps {
  conditionId: string | null
  showNepali: boolean
  compact?: boolean
}

export function TreatmentPanel({
  conditionId,
  showNepali,
  compact = false,
}: TreatmentPanelProps) {
  const condition = EYE_CONDITIONS.find((c) => c.id === conditionId)

  if (!condition) {
    return (
      <p className={`text-slate-500 italic ${compact ? 'text-xs' : 'text-sm'}`}>
        {showNepali
          ? 'रोग छान्नुहोस् (बाँया प्यानल) — व्याख्या यहाँ देखिनेछ'
          : 'Select a condition (left panel) to show explanation here.'}
      </p>
    )
  }

  const layerLabels = condition.affectedLayers
    .map((id) => {
      const l = EYE_LAYERS.find((x) => x.id === id)
      return l ? (showNepali ? l.nameNe : l.nameEn) : id
    })
    .join(' → ')

  return (
    <div className={`${compact ? 'space-y-2 text-xs' : 'space-y-3 text-sm'}`}>
      <div>
        <h3 className={`font-semibold text-cyan-200 ${compact ? 'text-sm' : ''}`}>
          {showNepali ? condition.nameNe : condition.nameEn}
        </h3>
        <p className="text-[10px] text-red-300/80 mt-0.5">
          {showNepali ? 'प्रभावित तह:' : 'Affected layers:'} {layerLabels}
        </p>
        {!compact && (
          <p className="text-slate-400 mt-2 leading-relaxed">
            {showNepali ? condition.explanationNe : condition.explanationEn}
          </p>
        )}
      </div>
      <ul className={compact ? 'space-y-1' : 'space-y-2'}>
        {condition.treatments.map((t) => (
          <li
            key={t.nameEn}
            className={`flex gap-2 bg-slate-800/60 rounded-md border border-slate-700/80 ${
              compact ? 'px-2 py-1' : 'px-3 py-2 rounded-lg'
            }`}
          >
            <span className={compact ? 'text-base shrink-0' : 'text-lg shrink-0'}>
              {TREATMENT_ICONS[t.type]}
            </span>
            <div className="min-w-0">
              <p className="font-medium text-slate-200 truncate">
                {showNepali ? t.nameNe : t.nameEn}
              </p>
              <p className="text-slate-500 text-[10px] mt-0.5 line-clamp-2">
                {showNepali ? t.noteNe : t.noteEn}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
