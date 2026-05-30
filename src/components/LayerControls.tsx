import { EYE_CONDITIONS } from '../data/conditions'
import type { EyeLayerId } from '../data/eyeLayers'
import type { EyeViewMode } from '../types/viewMode'
import { VIEW_MODE_LABELS } from '../types/viewMode'
import { AnatomyNavigator } from './AnatomyNavigator'
import { PeelControls } from './PeelControls'
import { getFocusStateForCondition } from '../utils/eyeState'

interface LayerControlsProps {
  peeledCount: number
  onPeelChange: (depth: number) => void
  activeLayer: EyeLayerId | null
  onLayerSelect: (index: number, id: EyeLayerId | null) => void
  selectedConditionId: string | null
  onConditionChange: (id: string | null) => void
  showNepali: boolean
  onShowNepaliChange: (v: boolean) => void
  viewMode: EyeViewMode
  onViewModeChange: (mode: EyeViewMode) => void
  showGhostShells: boolean
  onShowGhostShellsChange: (v: boolean) => void
  autoFocus: boolean
  onAutoFocusChange: (v: boolean) => void
}

export function LayerControls({
  peeledCount,
  onPeelChange,
  activeLayer,
  onLayerSelect,
  selectedConditionId,
  onConditionChange,
  showNepali,
  onShowNepaliChange,
  viewMode,
  onViewModeChange,
  showGhostShells,
  onShowGhostShellsChange,
  autoFocus,
  onAutoFocusChange,
}: LayerControlsProps) {
  const selectedCondition = EYE_CONDITIONS.find((c) => c.id === selectedConditionId)

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="lg:hidden rounded-lg border border-slate-700 bg-slate-950/50 p-2">
        <p className="text-[10px] uppercase text-slate-500 mb-2">
          {showNepali ? 'दृश्य मोड' : 'View mode'}
        </p>
        <div className="grid grid-cols-3 gap-1">
          {(['whole', 'transparent', 'cutaway'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onViewModeChange(mode)}
              className={`text-[10px] py-2 rounded-md border ${
                viewMode === mode
                  ? 'bg-cyan-800 border-cyan-600 text-cyan-100'
                  : 'border-slate-700 text-slate-500'
              }`}
            >
              {showNepali ? VIEW_MODE_LABELS[mode].ne : VIEW_MODE_LABELS[mode].en}
            </button>
          ))}
        </div>
      </div>

      <PeelControls
        peeledCount={peeledCount}
        onPeelChange={onPeelChange}
        showNepali={showNepali}
      />

      <AnatomyNavigator
        focusDepth={peeledCount}
        activeLayer={activeLayer}
        onLayerSelect={onLayerSelect}
        selectedConditionId={selectedConditionId}
        showNepali={showNepali}
      />

      <div className="rounded-lg bg-slate-800/40 border border-slate-700/60 p-2.5 space-y-2">
        <p className="hidden lg:block text-[11px] text-slate-500 leading-snug">
          {showNepali
            ? VIEW_MODE_LABELS[viewMode].hintNe
            : VIEW_MODE_LABELS[viewMode].hint}
        </p>
        <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showGhostShells}
            onChange={(e) => onShowGhostShellsChange(e.target.checked)}
            className="accent-cyan-500"
          />
          {showNepali
            ? 'खोलेका तह हल्का देखाउने'
            : 'Show faded peeled layers'}
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={autoFocus}
            onChange={(e) => onAutoFocusChange(e.target.checked)}
            className="accent-cyan-500"
          />
          {showNepali ? 'रोगमा स्वत: फोकस' : 'Auto-focus on disease'}
        </label>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showNepali}
            onChange={(e) => onShowNepaliChange(e.target.checked)}
            className="accent-cyan-500"
          />
          {showNepali ? 'अंग्रेजी लेबल' : 'Show Nepali labels'}
        </label>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">
          {showNepali ? 'रोग देखाउनुहोस्' : 'Demonstrate condition'}
        </h2>
        <select
          value={selectedConditionId ?? ''}
          onChange={(e) => onConditionChange(e.target.value || null)}
          className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200"
        >
          <option value="">— {showNepali ? 'कुनै पनि होइन' : 'None'} —</option>
          {EYE_CONDITIONS.map((c) => (
            <option key={c.id} value={c.id}>
              {showNepali ? c.nameNe : c.nameEn}
            </option>
          ))}
        </select>
        {selectedCondition && (
          <button
            type="button"
            onClick={() => {
              const { peeledCount: p, activeLayer: l } =
                getFocusStateForCondition(selectedCondition.id)
              onPeelChange(p)
              if (l) onLayerSelect(p, l)
              onViewModeChange('transparent')
            }}
            className="mt-2 w-full text-xs py-2 rounded-lg bg-red-900/30 border border-red-700/50 text-red-200 hover:bg-red-900/50"
          >
            {showNepali ? 'प्रभावित तहमा जानुहोस्' : 'Jump to affected layer'}
          </button>
        )}
      </div>
    </div>
  )
}
