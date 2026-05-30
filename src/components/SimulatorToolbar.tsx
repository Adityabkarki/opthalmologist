import type { EyeViewMode } from '../types/viewMode'
import { VIEW_MODE_LABELS } from '../types/viewMode'
import { PeelControls } from './PeelControls'

const MODES: EyeViewMode[] = ['whole', 'transparent', 'cutaway']

interface SimulatorToolbarProps {
  viewMode: EyeViewMode
  onViewModeChange: (mode: EyeViewMode) => void
  cutDepth: number
  onCutDepthChange: (v: number) => void
  peeledCount: number
  onPeelChange: (depth: number) => void
  showNepali: boolean
}

export function SimulatorToolbar({
  viewMode,
  onViewModeChange,
  cutDepth,
  onCutDepthChange,
  peeledCount,
  onPeelChange,
  showNepali,
}: SimulatorToolbarProps) {
  const modeLabel = VIEW_MODE_LABELS[viewMode]

  return (
    <div className="shrink-0 flex flex-col gap-2.5 p-3 border-b border-slate-800/80 bg-slate-950/80">
      <PeelControls
        peeledCount={peeledCount}
        onPeelChange={onPeelChange}
        showNepali={showNepali}
        compact
      />

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] uppercase text-slate-500 font-medium shrink-0">
          {showNepali ? 'दृश्य' : 'View'}
        </span>
        <div className="flex flex-1 min-w-0 rounded-lg border border-slate-700 overflow-hidden">
          {MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onViewModeChange(mode)}
              title={VIEW_MODE_LABELS[mode].hint}
              className={`flex-1 min-w-0 text-[10px] sm:text-xs px-2 py-2 transition-colors truncate ${
                viewMode === mode
                  ? 'bg-cyan-800 text-cyan-100'
                  : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {showNepali ? VIEW_MODE_LABELS[mode].ne : VIEW_MODE_LABELS[mode].en}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-slate-500 leading-snug">
        {showNepali ? modeLabel.hintNe : modeLabel.hint}
      </p>

      {viewMode === 'cutaway' && (
        <div className="w-full">
          <label className="text-[10px] text-slate-500 block mb-1">
            {showNepali ? 'काट गहिराइ' : 'Slice position'}
          </label>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={cutDepth}
            onChange={(e) => onCutDepthChange(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
      )}
    </div>
  )
}
