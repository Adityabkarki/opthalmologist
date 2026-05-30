import { EYE_CONDITIONS } from '../data/conditions'
import { EYE_LAYERS, type EyeLayerId } from '../data/eyeLayers'

export function getPeelIndexForLayer(layerId: EyeLayerId): number {
  return EYE_LAYERS.findIndex((l) => l.id === layerId)
}

export function getFocusStateForCondition(conditionId: string | null): {
  peeledCount: number
  activeLayer: EyeLayerId | null
} {
  if (!conditionId) return { peeledCount: 0, activeLayer: null }
  const condition = EYE_CONDITIONS.find((c) => c.id === conditionId)
  if (!condition?.affectedLayers.length) return { peeledCount: 0, activeLayer: null }
  const layerId = condition.affectedLayers[0]
  const idx = getPeelIndexForLayer(layerId)
  return {
    peeledCount: idx >= 0 ? idx : 0,
    activeLayer: layerId,
  }
}
