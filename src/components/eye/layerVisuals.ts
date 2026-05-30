import { EYE_LAYERS, type EyeLayerId } from '../../data/eyeLayers'
import type { EyeViewMode } from '../../types/viewMode'
import * as THREE from 'three'

const LAYER_COLOR = Object.fromEntries(
  EYE_LAYERS.map((l) => [l.id, new THREE.Color(l.color)]),
) as Record<EyeLayerId, THREE.Color>

/** Natural transparency for realistic tissues (not peeled) */
export const LAYER_BASE: Record<
  EyeLayerId,
  { opacity: number; transmission: number; roughness: number }
> = {
  cornea: { opacity: 0.92, transmission: 0.55, roughness: 0.08 },
  iris: { opacity: 1, transmission: 0, roughness: 0.45 },
  lens: { opacity: 0.88, transmission: 0.25, roughness: 0.2 },
  vitreous: { opacity: 0.35, transmission: 0.4, roughness: 0.1 },
  retina: { opacity: 1, transmission: 0, roughness: 0.55 },
  choroid: { opacity: 1, transmission: 0, roughness: 0.7 },
  opticNerve: { opacity: 1, transmission: 0, roughness: 0.45 },
}

export const OUTER_SHELL_BASE = { opacity: 1, transmission: 0, roughness: 0.85 }

const OPTIC_NERVE_HEAD = new THREE.Color('#f4e4bc')
const OPTIC_NERVE_STEM = new THREE.Color('#e8d4a8')

export function resolveLayerOpacity(
  layerIndex: number,
  focusDepth: number,
  viewMode: EyeViewMode,
  showGhostShells: boolean,
  layerId: EyeLayerId,
): number {
  const base = LAYER_BASE[layerId].opacity

  if (focusDepth === 0 && viewMode === 'whole') return base

  if (layerIndex < focusDepth) {
    if (!showGhostShells) return 0
    return viewMode === 'transparent' ? 0.4 : 0.25
  }

  if (layerIndex === focusDepth && focusDepth > 0) return 1

  return base
}

function applyTeachingTint(
  mat: THREE.MeshStandardMaterial,
  layerId: EyeLayerId,
  layerIndex: number,
  focusDepth: number,
  peeledBack: boolean,
  opts: {
    active: boolean
    affected: boolean
    highlight: boolean
    focusTeaching: boolean
  },
) {
  const tint = LAYER_COLOR[layerId]
  const isOptic = layerId === 'opticNerve'

  if (!opts.focusTeaching && focusDepth === 0) {
    if (isOptic) {
      mat.color.copy(OPTIC_NERVE_HEAD)
      mat.vertexColors = false
    }
    return
  }

  if (peeledBack) {
    mat.color.set('#64748b')
    mat.emissive.set('#475569')
    mat.emissiveIntensity = opts.active ? 0.35 : 0.12
    mat.opacity = Math.min(mat.opacity, 0.45)
    return
  }

  if (opts.affected && opts.highlight) {
    mat.color.set('#ff6b8a')
    mat.emissive.set('#ff1144')
    mat.emissiveIntensity = 1.0
    mat.vertexColors = false
    return
  }

  if (opts.active) {
    mat.color.copy(tint)
    mat.emissive.copy(tint)
    mat.emissiveIntensity = 1.1
    mat.vertexColors = false
    if (isOptic) mat.color.copy(OPTIC_NERVE_HEAD)
    return
  }

  if (layerIndex === focusDepth && focusDepth > 0) {
    mat.color.copy(tint)
    mat.emissive.copy(tint)
    mat.emissiveIntensity = 0.55
    mat.vertexColors = false
    return
  }

  if (layerIndex > focusDepth) {
    mat.color.set('#1e293b')
    mat.emissive.set('#0f172a')
    mat.emissiveIntensity = 0
    mat.opacity = Math.min(mat.opacity, 0.18)
    mat.transparent = true
    mat.depthWrite = false
  }
}

export function applyLayerMaterial(
  mat: THREE.MeshStandardMaterial,
  layerId: EyeLayerId,
  layerIndex: number,
  focusDepth: number,
  viewMode: EyeViewMode,
  showGhostShells: boolean,
  opts: {
    active: boolean
    affected: boolean
    highlight: boolean
    clipPlanes: THREE.Plane[] | null
    focusTeaching: boolean
    meshName?: string
  },
) {
  const profile = LAYER_BASE[layerId]
  let opacity = resolveLayerOpacity(
    layerIndex,
    focusDepth,
    viewMode,
    showGhostShells,
    layerId,
  )

  const peeledBack = layerIndex < focusDepth
  const isCornea = layerId === 'cornea'
  const isOpticMesh =
    layerId === 'opticNerve' ||
    !!opts.meshName?.toLowerCase().includes('optic_disc')

  mat.transparent = opacity < 0.99 || isCornea
  mat.opacity = opacity
  mat.roughness = isOpticMesh ? 0.42 : isCornea ? 0.08 : profile.roughness
  mat.metalness = isCornea ? 0 : isOpticMesh ? 0.02 : 0.05

  if (isCornea && viewMode !== 'whole' && !peeledBack) {
    mat.opacity = Math.min(opacity, 0.8)
    mat.transparent = true
  }

  if (isOpticMesh && !peeledBack) {
    mat.vertexColors = false
    mat.color.copy(OPTIC_NERVE_HEAD)
    mat.roughness = 0.38
  }

  mat.depthWrite = opacity > 0.3
  mat.side = THREE.DoubleSide
  mat.clippingPlanes = opts.clipPlanes
  mat.clipShadows = !!opts.clipPlanes

  const teaching =
    opts.focusTeaching || focusDepth > 0 || opts.active || (opts.highlight && opts.affected)

  if (teaching) {
    applyTeachingTint(mat, layerId, layerIndex, focusDepth, peeledBack, opts)
  } else if (isOpticMesh) {
    mat.color.copy(OPTIC_NERVE_HEAD)
    mat.emissive.copy(OPTIC_NERVE_STEM)
    mat.emissiveIntensity = 0.08
    mat.vertexColors = false
  } else {
    mat.emissive.set('#000000')
    mat.emissiveIntensity = 0
  }
}

export function applyOpticNerveStemMaterial(mat: THREE.MeshStandardMaterial) {
  mat.color.copy(OPTIC_NERVE_STEM)
  mat.emissive.copy(OPTIC_NERVE_STEM)
  mat.emissiveIntensity = 0.15
  mat.roughness = 0.55
  mat.metalness = 0
}
