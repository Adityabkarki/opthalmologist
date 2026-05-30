import { Component, Suspense, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { RealisticEye } from './eye/RealisticEye'
import { CameraControls } from './eye/CameraControls'
import { SimulatorToolbar } from './SimulatorToolbar'
import { TreatmentStrip } from './TreatmentStrip'
import { LayerEducationPanel } from './LayerEducationPanel'
import type { EyeLayerId } from '../data/eyeLayers'
import type { EyeViewMode } from '../types/viewMode'

interface EyeSimulatorProps {
  peeledCount: number
  activeLayer: EyeLayerId | null
  affectedLayers: EyeLayerId[]
  conditionId: string | null
  highlightCondition: boolean
  viewMode: EyeViewMode
  showGhostShells: boolean
  cutDepth: number
  showNepali: boolean
  onViewModeChange: (mode: EyeViewMode) => void
  onCutDepthChange: (v: number) => void
  onPeelChange: (depth: number) => void
}

class GLTFErrorBoundary extends Component<
  { children: ReactNode; onError: (msg: string) => void },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    const hint =
      error.message.includes('download-model') || error.message.includes('npm run')
        ? error.message
        : `Could not load eye model. Run: npm run download-model — ${error.message}`
    this.props.onError(hint)
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function SceneContent(
  props: Omit<EyeSimulatorProps, 'onViewModeChange' | 'onCutDepthChange'>,
) {
  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 8]} intensity={2} />
      <directionalLight position={[-5, 3, -4]} intensity={0.8} color="#bfdbfe" />
      <pointLight position={[0, 2, 4]} intensity={0.6} />
      <hemisphereLight args={['#f8fafc', '#1e293b', 0.8]} />
      <RealisticEye
        peeledCount={props.peeledCount}
        activeLayer={props.activeLayer}
        affectedLayers={props.affectedLayers}
        conditionId={props.conditionId}
        highlightCondition={props.highlightCondition}
        viewMode={props.viewMode}
        showGhostShells={props.showGhostShells}
        cutDepth={props.cutDepth}
        showNepali={props.showNepali}
      />
      <ContactShadows
        position={[0, -0.85, 0]}
        opacity={0.2}
        scale={2.5}
        blur={2}
        far={1.2}
      />
      <CameraControls
        allowAutoRotate={props.peeledCount === 0 && props.viewMode === 'whole'}
      />
    </>
  )
}

export function EyeSimulator(props: EyeSimulatorProps) {
  const [loadError, setLoadError] = useState<string | null>(null)

  return (
    <div className="flex flex-col h-full min-h-0 w-full bg-gradient-to-b from-slate-900 via-[#0c1222] to-[#070b14]">
      <SimulatorToolbar
        viewMode={props.viewMode}
        onViewModeChange={props.onViewModeChange}
        cutDepth={props.cutDepth}
        onCutDepthChange={props.onCutDepthChange}
        peeledCount={props.peeledCount}
        onPeelChange={props.onPeelChange}
        showNepali={props.showNepali}
      />

      <LayerEducationPanel
        activeLayer={props.activeLayer}
        peeledCount={props.peeledCount}
        affectedLayers={props.affectedLayers}
        conditionId={props.conditionId}
        showNepali={props.showNepali}
      />

      <div className="relative flex-1 min-h-[300px] w-full">
        {props.peeledCount > 0 && (
          <div className="absolute top-2 right-2 z-10 flex flex-col gap-1 pointer-events-auto">
            <button
              type="button"
              onClick={() => props.onPeelChange(props.peeledCount + 1)}
              className="w-10 h-10 rounded-lg bg-cyan-900/90 border border-cyan-500/60 text-cyan-100 text-lg font-bold shadow-lg hover:bg-cyan-800"
              title={props.showNepali ? 'एक तह खोल्नुहोस्' : 'Peel one layer'}
            >
              +
            </button>
            <button
              type="button"
              onClick={() => props.onPeelChange(props.peeledCount - 1)}
              className="w-10 h-10 rounded-lg bg-slate-900/90 border border-slate-600 text-slate-200 text-lg font-bold shadow-lg hover:bg-slate-800"
              title={props.showNepali ? 'एक तह पछाडि' : 'Unpeel one layer'}
            >
              −
            </button>
          </div>
        )}
        {loadError && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/95 p-6">
            <p className="text-sm text-red-300 text-center max-w-md">{loadError}</p>
          </div>
        )}

        <Canvas
          className="!absolute inset-0"
          style={{ width: '100%', height: '100%' }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: false, localClippingEnabled: true }}
          camera={{ position: [0, 0, 3.2], fov: 42, near: 0.01, far: 100 }}
          onCreated={({ gl }) => gl.setClearColor('#0a0f1a')}
        >
          <color attach="background" args={['#0a0f1a']} />
          <Suspense fallback={null}>
            <GLTFErrorBoundary onError={setLoadError}>
              <SceneContent {...props} />
            </GLTFErrorBoundary>
          </Suspense>
        </Canvas>
      </div>

      <TreatmentStrip
        conditionId={props.conditionId}
        showNepali={props.showNepali}
      />

      <p className="shrink-0 px-3 py-1.5 text-[10px] sm:text-xs text-slate-500 text-center border-t border-slate-800/60 bg-slate-950/50">
        {props.showNepali
          ? 'घुमाउनुहोस् (तल्लो-माथि र दायाँ-बायाँ) · जुम · दायाँ-क्लिक प्यान'
          : 'Drag to rotate (any direction) · Scroll zoom · Right-drag to pan'}
      </p>
    </div>
  )
}
