import { useState, useMemo, useCallback, useEffect } from 'react'
import { EyeSimulator } from './components/EyeSimulator'
import { LayerControls } from './components/LayerControls'
import { ChatPanel } from './components/ChatPanel'
import { TreatmentPanel } from './components/TreatmentPanel'
import { MobileTabNav, type AppPanel } from './components/MobileTabNav'
import { PanelSection } from './components/PanelSection'
import { EYE_CONDITIONS } from './data/conditions'
import type { EyeLayerId } from './data/eyeLayers'
import type { EyeViewMode } from './types/viewMode'
import { getFocusStateForCondition } from './utils/eyeState'
import { clampPeelDepth, layerAtPeelDepth } from './utils/layerPeel'

function App() {
  const [peeledCount, setPeeledCount] = useState(0)
  const [activeLayer, setActiveLayer] = useState<EyeLayerId | null>(null)
  const [selectedConditionId, setSelectedConditionId] = useState<string | null>(
    null,
  )
  const [showNepali, setShowNepali] = useState(true)
  const [viewMode, setViewMode] = useState<EyeViewMode>('whole')
  const [showGhostShells, setShowGhostShells] = useState(true)
  const [cutDepth, setCutDepth] = useState(0)
  const [autoFocus, setAutoFocus] = useState(true)
  const [mobilePanel, setMobilePanel] = useState<AppPanel>('simulator')

  const affectedLayers = useMemo(() => {
    const c = EYE_CONDITIONS.find((x) => x.id === selectedConditionId)
    return c?.affectedLayers ?? []
  }, [selectedConditionId])

  const applyConditionFocus = useCallback(
    (conditionId: string | null) => {
      setSelectedConditionId(conditionId)
      if (!autoFocus || !conditionId) return
      const { peeledCount: peel, activeLayer: layer } =
        getFocusStateForCondition(conditionId)
      setPeeledCount(peel)
      setActiveLayer(layer)
      setViewMode('transparent')
      setMobilePanel('simulator')
    },
    [autoFocus],
  )

  useEffect(() => {
    if (!autoFocus || !selectedConditionId) return
    const { peeledCount: peel, activeLayer: layer } =
      getFocusStateForCondition(selectedConditionId)
    setPeeledCount(peel)
    setActiveLayer(layer)
  }, [selectedConditionId, autoFocus])

  const handlePeelChange = useCallback((depth: number) => {
    const peel = clampPeelDepth(depth)
    setPeeledCount(peel)
    if (peel > 0) {
      setActiveLayer(layerAtPeelDepth(peel))
      setViewMode((m) => (m === 'whole' ? 'transparent' : m))
    } else {
      setActiveLayer(null)
    }
  }, [])

  const handleLayerSelect = useCallback((index: number, layerId: EyeLayerId | null) => {
    if (layerId === null) {
      setPeeledCount(0)
      setActiveLayer(null)
      return
    }
    setPeeledCount(index)
    setActiveLayer(layerId)
    setViewMode((m) => (m === 'whole' ? 'transparent' : m))
  }, [])

  const simulatorProps = {
    peeledCount,
    activeLayer,
    affectedLayers,
    conditionId: selectedConditionId,
    highlightCondition: !!selectedConditionId,
    viewMode,
    showGhostShells,
    cutDepth,
    showNepali,
    onViewModeChange: setViewMode,
    onCutDepthChange: setCutDepth,
    onPeelChange: handlePeelChange,
  }

  const layersPanel = (
    <LayerControls
      peeledCount={peeledCount}
      onPeelChange={handlePeelChange}
      activeLayer={activeLayer}
      onLayerSelect={handleLayerSelect}
      selectedConditionId={selectedConditionId}
      onConditionChange={applyConditionFocus}
      showNepali={showNepali}
      onShowNepaliChange={setShowNepali}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      showGhostShells={showGhostShells}
      onShowGhostShellsChange={setShowGhostShells}
      autoFocus={autoFocus}
      onAutoFocusChange={setAutoFocus}
    />
  )

  return (
    <div className="flex flex-col h-dvh max-h-dvh w-full overflow-hidden bg-[#0c1222] text-slate-100">
      <header className="shrink-0 border-b border-slate-800 bg-slate-950/80 px-4 py-3 sm:px-6">
        <div className="max-w-[2400px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg xl:text-xl font-semibold tracking-tight text-white truncate">
              NetraSim — Eye Layer Simulator
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {showNepali
                ? 'वास्तविक आँखा · तहहरू · बिरामीसँग व्याख्या'
                : 'Realistic anatomy · Layers · Patient education'}
            </p>
          </div>
          <span className="shrink-0 text-[10px] sm:text-xs text-amber-500/90 bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-800/40">
            {showNepali ? 'शैक्षिक मात्र' : 'Educational use only'}
          </span>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden flex flex-col">
        {/* Desktop / projector: three columns, full viewport height */}
        <div className="hidden lg:flex flex-1 min-h-0 w-full justify-center overflow-hidden">
          <div className="w-full max-w-[2400px] h-full min-h-0 grid grid-cols-12 gap-4 p-4 xl:gap-5 xl:p-5 2xl:gap-6 2xl:p-6 items-stretch">
            <div className="col-span-3 min-h-0 h-full flex flex-col">
              <PanelSection
                className="flex-1 min-h-0"
                title={showNepali ? 'आँखाका तह' : 'Eye layers'}
                subtitle={
                  showNepali
                    ? 'अगाडि बाट पछाडि सम्म छान्नुहोस्'
                    : 'Select from front to back'
                }
                bodyClassName="overflow-y-auto"
              >
                {layersPanel}
              </PanelSection>
            </div>

            <div className="col-span-6 min-h-0 h-full flex flex-col">
              <PanelSection
                className="flex-1 min-h-0"
                title={showNepali ? '३डी आँखा' : '3D eye model'}
                subtitle={
                  showNepali
                    ? 'घुमाउनुहोस् · जुम · माथि दृश्य मोड'
                    : 'Rotate · Zoom · View modes above canvas'
                }
                noPadding
                bodyClassName="min-h-0 flex-1 flex flex-col"
              >
                <EyeSimulator {...simulatorProps} />
              </PanelSection>
            </div>

            <div className="col-span-3 min-h-0 h-full flex flex-col">
              <PanelSection
                className="flex-1 min-h-0"
                title={showNepali ? 'निदान सहायक' : 'Diagnostic assistant'}
                subtitle={
                  showNepali
                    ? 'बिरामीको शिकायत र तपाईंको नोट'
                    : 'Patient complaint & your notes'
                }
                bodyClassName="flex flex-col min-h-0 overflow-hidden !p-3 xl:!p-4"
              >
                <ChatPanel
                  onConditionSuggested={applyConditionFocus}
                  showNepali={showNepali}
                />
              </PanelSection>
            </div>
          </div>
        </div>

        {/* Mobile / tablet: one panel at a time + bottom tabs */}
        <div className="lg:hidden flex flex-1 min-h-0 flex-col overflow-hidden">
        <div className="flex-1 min-h-0 h-full overflow-hidden p-3 sm:p-4 flex flex-col">
          {mobilePanel === 'simulator' && (
            <PanelSection
              title={showNepali ? '३डी आँखा' : '3D eye model'}
              noPadding
              bodyClassName="min-h-0 flex-1 flex flex-col"
              className="h-full min-h-0"
            >
              <EyeSimulator {...simulatorProps} />
            </PanelSection>
          )}

          {mobilePanel === 'layers' && (
            <PanelSection
              title={showNepali ? 'आँखाका तह' : 'Eye layers'}
              className="h-full min-h-0"
              bodyClassName="overflow-y-auto"
            >
              {layersPanel}
            </PanelSection>
          )}

          {mobilePanel === 'chat' && (
            <PanelSection
              title={showNepali ? 'निदान सहायक' : 'Diagnostic assistant'}
              className="h-full min-h-0"
              bodyClassName="flex flex-col min-h-0 overflow-hidden !p-3"
            >
              <ChatPanel
                onConditionSuggested={applyConditionFocus}
                showNepali={showNepali}
              />
            </PanelSection>
          )}

          {mobilePanel === 'treatment' && (
            <PanelSection
              title={
                showNepali ? 'उपचार योजना' : 'Treatment plan'
              }
              className="h-full min-h-0"
              bodyClassName="overflow-y-auto"
            >
              <TreatmentPanel
                conditionId={selectedConditionId}
                showNepali={showNepali}
              />
            </PanelSection>
          )}
        </div>

        <MobileTabNav
          active={mobilePanel}
          onChange={setMobilePanel}
          showNepali={showNepali}
        />
        </div>
      </main>
    </div>
  )
}

export default App
