import { EYE_LAYERS } from '../data/eyeLayers'

interface PeelControlsProps {
  peeledCount: number
  onPeelChange: (depth: number) => void
  showNepali: boolean
  compact?: boolean
}

export function PeelControls({
  peeledCount,
  onPeelChange,
  showNepali,
  compact = false,
}: PeelControlsProps) {
  const max = EYE_LAYERS.length

  function step(delta: number) {
    onPeelChange(peeledCount + delta)
  }

  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2'}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase text-slate-500 font-medium">
          {showNepali ? 'तह खोल्नुहोस् (प्याज जस्तै)' : 'Peel layers (like an onion)'}
        </span>
        <button
          type="button"
          onClick={() => onPeelChange(0)}
          disabled={peeledCount === 0}
          className="text-[10px] px-2 py-0.5 rounded-md text-slate-500 hover:text-slate-200 disabled:opacity-30 border border-slate-700"
        >
          {showNepali ? 'पूरै' : 'Reset'}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={peeledCount <= 0}
          aria-label={showNepali ? 'एक तह पछाडि' : 'Peel back one layer'}
          className="shrink-0 w-9 h-9 rounded-lg bg-slate-800 border border-slate-600 text-slate-200 hover:bg-slate-700 disabled:opacity-30 text-lg font-medium"
        >
          −
        </button>

        <input
          type="range"
          min={0}
          max={max}
          step={1}
          value={peeledCount}
          onChange={(e) => onPeelChange(Number(e.target.value))}
          className="flex-1 accent-cyan-500 min-w-0"
          aria-valuetext={
            peeledCount === 0
              ? showNepali
                ? 'पूरै आँखा'
                : 'Whole eye'
              : showNepali
                ? EYE_LAYERS[peeledCount - 1]?.nameNe ?? ''
                : EYE_LAYERS[peeledCount - 1]?.nameEn ?? ''
          }
        />

        <button
          type="button"
          onClick={() => step(1)}
          disabled={peeledCount >= max}
          aria-label={showNepali ? 'एक तह खोल्नुहोस्' : 'Peel one layer'}
          className="shrink-0 w-9 h-9 rounded-lg bg-cyan-900 border border-cyan-600 text-cyan-100 hover:bg-cyan-800 disabled:opacity-30 text-lg font-medium"
        >
          +
        </button>
      </div>

      <p className="text-[10px] text-slate-500 leading-snug">
        {peeledCount === 0
          ? showNepali
            ? 'स्लाइडर तान्नुहोस् वा + थिच्नुहोस् — बाहिरका तह अलग देखिन्छन्'
            : 'Drag slider or press + — outer layers split apart for teaching'
          : showNepali
            ? `अहिले हेर्दै: ${EYE_LAYERS[Math.min(peeledCount, max) - 1]?.nameNe ?? ''}`
            : `Now showing: ${EYE_LAYERS[Math.min(peeledCount, max) - 1]?.nameEn ?? ''}`}
      </p>
    </div>
  )
}
