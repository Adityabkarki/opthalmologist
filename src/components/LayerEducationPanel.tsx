import { EYE_CONDITIONS } from '../data/conditions'
import { EYE_LAYERS, type EyeLayerId } from '../data/eyeLayers'

interface LayerEducationPanelProps {
  activeLayer: EyeLayerId | null
  peeledCount: number
  affectedLayers: EyeLayerId[]
  conditionId: string | null
  showNepali: boolean
}

export function LayerEducationPanel({
  activeLayer,
  peeledCount,
  affectedLayers,
  conditionId,
  showNepali,
}: LayerEducationPanelProps) {
  const layer = activeLayer
    ? EYE_LAYERS.find((l) => l.id === activeLayer)
    : null
  const condition = EYE_CONDITIONS.find((c) => c.id === conditionId)
  const isAffected = activeLayer && affectedLayers.includes(activeLayer)

  if (!layer && peeledCount === 0) {
    return (
      <div className="shrink-0 px-3 py-2.5 border-b border-slate-800/80 bg-slate-900/50">
        <p className="text-xs text-slate-400 leading-relaxed">
          {showNepali
            ? 'तह स्लाइडर वा बाँया सूचीबाट तह छान्नुहोस् — बिरामीलाई प्याज जस्तै तह तह देखाउनुहोस्।'
            : 'Use the peel slider or layer list — peel the eye like an onion to explain each part.'}
        </p>
      </div>
    )
  }

  return (
    <div
      className={`shrink-0 px-3 py-2.5 border-b border-slate-800/80 ${
        isAffected ? 'bg-red-950/25' : 'bg-cyan-950/20'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            {showNepali ? 'बिरामीलाई भन्नुहोस्' : 'Explain to patient'}
          </p>
          <h3 className="text-sm font-semibold text-white mt-0.5 flex items-center gap-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: layer?.color }}
            />
            {layer
              ? showNepali
                ? layer.nameNe
                : layer.nameEn
              : showNepali
                ? 'पूरै आँखा'
                : 'Whole eye'}
          </h3>
        </div>
        {peeledCount > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 shrink-0">
            {showNepali ? `तह ${peeledCount}/${EYE_LAYERS.length}` : `Layer ${peeledCount}/${EYE_LAYERS.length}`}
          </span>
        )}
      </div>

      {layer && (
        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
          {showNepali ? layer.descriptionNe : layer.descriptionEn}
        </p>
      )}

      {isAffected && condition && (
        <p className="text-xs text-red-200/90 mt-2 leading-relaxed border-t border-red-900/40 pt-2">
          <span className="font-medium">
            {showNepali ? 'यो रोगमा: ' : 'In this condition: '}
          </span>
          {showNepali ? condition.explanationNe : condition.explanationEn}
        </p>
      )}
    </div>
  )
}
