import { Suspense } from 'react'
import { Html, useProgress } from '@react-three/drei'
import { GlbEyeModel } from './GlbEyeModel'
import type { EyeLayerId } from '../../data/eyeLayers'
import type { EyeViewMode } from '../../types/viewMode'

interface RealisticEyeProps {
  peeledCount: number
  activeLayer: EyeLayerId | null
  affectedLayers: EyeLayerId[]
  conditionId: string | null
  highlightCondition: boolean
  viewMode: EyeViewMode
  showGhostShells: boolean
  cutDepth: number
  showNepali: boolean
}

function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="text-xs text-cyan-300 bg-slate-900/95 px-4 py-2 rounded-lg border border-slate-600">
        Loading eye model… {Math.round(progress)}%
      </div>
    </Html>
  )
}

export function RealisticEye(props: RealisticEyeProps) {
  return (
    <Suspense fallback={<Loader />}>
      <GlbEyeModel {...props} />
    </Suspense>
  )
}
