import { EYE_LAYERS, type EyeLayerId } from '../data/eyeLayers'
import { EYE_CONDITIONS } from '../data/conditions'

interface AnatomyNavigatorProps {
  focusDepth: number
  activeLayer: EyeLayerId | null
  onLayerSelect: (index: number, id: EyeLayerId | null) => void
  selectedConditionId: string | null
  showNepali: boolean
}

export function AnatomyNavigator({
  focusDepth,
  activeLayer,
  onLayerSelect,
  selectedConditionId,
  showNepali,
}: AnatomyNavigatorProps) {
  const condition = EYE_CONDITIONS.find((c) => c.id === selectedConditionId)
  const activeMeta = activeLayer
    ? EYE_LAYERS.find((l) => l.id === activeLayer)
    : null

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-950/50 p-3">
      <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium mb-2">
        {showNepali ? 'तह छान्नुहोस् (अगाडि → पछाडि)' : 'Choose layer (front → back)'}
      </p>
      <div className="flex flex-col-reverse gap-0.5">
        {EYE_LAYERS.map((layer, index) => {
          const isActive = activeLayer === layer.id
          const isPassed = index < focusDepth
          const isAffected = condition?.affectedLayers.includes(layer.id)

          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => onLayerSelect(index, layer.id)}
              className={`group flex items-center gap-2 w-full text-left px-2 py-2 rounded-lg transition-all border ${
                isActive
                  ? 'bg-cyan-950/80 border-cyan-500/70 shadow-sm shadow-cyan-900/30'
                  : isAffected
                    ? 'bg-red-950/40 border-red-800/50 hover:border-red-600/60'
                    : isPassed
                      ? 'bg-slate-900/30 border-slate-800/50 opacity-70'
                      : 'bg-slate-800/40 border-transparent hover:border-slate-600'
              }`}
            >
              <span
                className="shrink-0 w-1.5 rounded-full transition-all self-stretch min-h-[28px]"
                style={{
                  backgroundColor: isActive || isAffected ? layer.color : '#475569',
                  opacity: isPassed && !isActive ? 0.4 : 1,
                }}
              />
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-xs font-medium truncate ${
                    isActive ? 'text-cyan-100' : 'text-slate-300'
                  }`}
                >
                  {showNepali ? layer.nameNe : layer.nameEn}
                </span>
                {isActive && (
                  <span className="text-[10px] text-cyan-500/80">
                    {showNepali ? 'अहिले हेर्दै' : 'Viewing now'}
                  </span>
                )}
                {isPassed && !isActive && (
                  <span className="text-[10px] text-slate-600">
                    {showNepali ? 'पारदर्शी' : 'Faded'}
                  </span>
                )}
              </span>
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => onLayerSelect(0, null)}
          className={`flex items-center gap-2 w-full text-left px-2 py-2.5 rounded-lg border mt-1 ${
            focusDepth === 0 && !activeLayer
              ? 'bg-slate-800 border-slate-500 text-white'
              : 'bg-slate-800/30 border-transparent text-slate-400 hover:border-slate-600'
          }`}
        >
          <span className="text-base leading-none">👁️</span>
          <span className="text-xs font-medium">
            {showNepali ? 'पूरै आँखा' : 'Complete eye'}
          </span>
        </button>
      </div>

      {activeMeta && (
        <p className="mt-2 text-[11px] text-slate-400 leading-relaxed border-t border-slate-800/60 pt-2">
          {showNepali ? activeMeta.descriptionNe : activeMeta.descriptionEn}
        </p>
      )}
    </div>
  )
}
