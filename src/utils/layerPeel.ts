import * as THREE from 'three'
import { EYE_LAYERS, type EyeLayerId } from '../data/eyeLayers'
import type { EyeViewMode } from '../types/viewMode'

const BASE_SPACING = 0.18

/** Spatial offset so peeled layers fan apart (onion-style) */
export function computeLayerPeelOffset(
  layerIndex: number,
  focusDepth: number,
  viewMode: EyeViewMode,
): THREE.Vector3 {
  if (viewMode === 'whole' || focusDepth === 0) {
    return new THREE.Vector3(0, 0, 0)
  }

  if (layerIndex < focusDepth) {
    const layer = EYE_LAYERS[layerIndex]
    const step = (focusDepth - layerIndex) * BASE_SPACING * (layer?.peelDistance ?? 1)
    return new THREE.Vector3(0, step * 0.25, step)
  }

  return new THREE.Vector3(0, 0, 0)
}

export function computeOuterPeelOffset(
  focusDepth: number,
  viewMode: EyeViewMode,
): THREE.Vector3 {
  if (viewMode === 'whole' || focusDepth === 0) {
    return new THREE.Vector3(0, 0, 0)
  }
  const step = (focusDepth + 0.6) * BASE_SPACING
  return new THREE.Vector3(0, step * 0.2, step)
}

export function clampPeelDepth(n: number): number {
  return Math.max(0, Math.min(EYE_LAYERS.length, Math.round(n)))
}

export function layerAtPeelDepth(depth: number): EyeLayerId | null {
  if (depth <= 0) return null
  const idx = Math.min(depth, EYE_LAYERS.length - 1)
  return EYE_LAYERS[idx]?.id ?? null
}
