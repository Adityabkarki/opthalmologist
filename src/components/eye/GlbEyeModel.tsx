import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { EyeLayerId } from '../../data/eyeLayers'
import { EYE_LAYERS } from '../../data/eyeLayers'
import type { EyeViewMode } from '../../types/viewMode'
import {
  EYE_GLB_PATH,
  matchLayerFromMeshName,
} from '../../data/glbLayerMap'
import {
  applyLayerMaterial,
  applyOpticNerveStemMaterial,
  OUTER_SHELL_BASE,
} from './layerVisuals'
import { updateCutPlane } from './clipPlane'
import {
  computeLayerPeelOffset,
  computeOuterPeelOffset,
} from '../../utils/layerPeel'

interface GlbEyeModelProps {
  peeledCount: number
  activeLayer: EyeLayerId | null
  affectedLayers: EyeLayerId[]
  highlightCondition: boolean
  viewMode: EyeViewMode
  showGhostShells: boolean
  cutDepth: number
}

type LayerGroups = Record<EyeLayerId | 'outer', THREE.Group>

const MODEL_SETUP_HINT =
  'Eye model file is missing or invalid. From the project folder run: npm run download-model — then refresh the page.'

function resolveGltfScene(gltf: {
  scene?: THREE.Object3D
  scenes?: THREE.Object3D[]
}): THREE.Object3D {
  const scene = gltf.scene ?? gltf.scenes?.[0]
  if (scene && typeof scene.traverse === 'function') return scene
  throw new Error(MODEL_SETUP_HINT)
}

export type EyeModelRoot = THREE.Group & {
  userData: {
    layers: LayerGroups
  }
}

/** Visible Human mesh has optic disc only — add a teaching nerve stem */
function addTeachingOpticNerveStem(layers: LayerGroups) {
  const g = layers.opticNerve
  const box = new THREE.Box3().setFromObject(g)
  if (box.isEmpty()) return

  const center = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  const stemLen = Math.max(size.z, size.y, 0.08) * 1.8
  const stemR = Math.max(size.x, 0.04) * 0.55

  const geo = new THREE.CylinderGeometry(stemR, stemR * 1.15, stemLen, 16)
  const mat = new THREE.MeshStandardMaterial({ color: '#e8d4a8', roughness: 0.5 })
  applyOpticNerveStemMaterial(mat)

  const stem = new THREE.Mesh(geo, mat)
  stem.name = 'NetraSim_optic_nerve_stem'
  stem.position.copy(center)
  stem.position.z -= stemLen * 0.45
  stem.rotation.x = Math.PI / 2
  g.add(stem)
}

function fixMeshMaterials(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || !obj.geometry) return
    const hasVertexColors = !!obj.geometry.getAttribute('color')
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
    const fixed = mats.filter(Boolean).map((mat) => {
      let std: THREE.MeshStandardMaterial
      if (mat instanceof THREE.MeshStandardMaterial) {
        std = mat.clone()
      } else {
        std = new THREE.MeshStandardMaterial({
          color: 0xcccccc,
          roughness: 0.5,
          metalness: 0.05,
        })
      }
      if (hasVertexColors) {
        std.vertexColors = true
        std.color.set(0xffffff)
      }
      std.side = THREE.DoubleSide
      std.transparent = false
      std.opacity = 1
      std.depthWrite = true
      return std
    })
    if (fixed.length > 0) {
      obj.material = Array.isArray(obj.material) ? fixed : fixed[0]
    }
    obj.visible = true
    obj.frustumCulled = false
  })
}

function buildEyeRoot(source: THREE.Object3D): EyeModelRoot {
  if (!source || typeof source.traverse !== 'function') {
    throw new Error(MODEL_SETUP_HINT)
  }

  const layers = {} as LayerGroups
  EYE_LAYERS.forEach((l) => {
    layers[l.id] = new THREE.Group()
    layers[l.id].name = `layer-${l.id}`
  })
  layers.outer = new THREE.Group()
  layers.outer.name = 'layer-outer'

  const clone = source.clone(true)
  const meshes: THREE.Mesh[] = []
  clone.traverse((obj) => {
    if (obj instanceof THREE.Mesh) meshes.push(obj)
  })

  for (const obj of meshes) {
    const layer = matchLayerFromMeshName(obj.name)
    const target =
      layer === 'extra'
        ? layers.outer
        : (layers[layer as EyeLayerId | 'outer'] ?? layers.outer)
    target.add(obj)
  }

  if (meshes.length === 0) {
    throw new Error(
      `${MODEL_SETUP_HINT} (loaded file has no meshes — you may have a corrupted download.)`,
    )
  }

  Object.values(layers).forEach((g) => fixMeshMaterials(g))

  const assembly = new THREE.Group()
  assembly.name = 'NetraSimEyeAssembly'
  assembly.add(layers.outer)
  EYE_LAYERS.forEach((l) => {
    assembly.add(layers[l.id])
  })

  // Rotate first, then center — avoids pushing the model off-screen
  assembly.rotation.set(-Math.PI / 2, 0, 0)
  assembly.updateMatrixWorld(true)

  let box = new THREE.Box3().setFromObject(assembly)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z, 0.001)
  const scale = 2.2 / maxDim

  assembly.scale.setScalar(scale)
  assembly.updateMatrixWorld(true)
  box = new THREE.Box3().setFromObject(assembly)
  const center = box.getCenter(new THREE.Vector3())
  assembly.position.set(-center.x, -center.y, -center.z)
  assembly.updateMatrixWorld(true)

  addTeachingOpticNerveStem(layers)

  const root = new THREE.Group() as EyeModelRoot
  root.name = 'NetraSimEye'
  root.add(assembly)

  root.userData.layers = layers

  return root
}

export function GlbEyeModel({
  peeledCount,
  activeLayer,
  affectedLayers,
  highlightCondition,
  viewMode,
  showGhostShells,
  cutDepth,
}: GlbEyeModelProps) {
  const gltf = useGLTF(EYE_GLB_PATH)
  const { gl } = useThree()
  const clipPlane = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0))
  const rootRef = useRef<EyeModelRoot>(null)

  const sourceScene = useMemo(() => resolveGltfScene(gltf), [gltf.scene])

  const eyeRoot = useMemo(
    () => buildEyeRoot(sourceScene),
    [sourceScene],
  )

  const useClip = viewMode === 'cutaway'

  useEffect(() => {
    gl.localClippingEnabled = useClip
  }, [useClip, gl])

  useFrame(() => {
    if (!useClip) return
    updateCutPlane(clipPlane.current, eyeRoot, cutDepth)
  })

  useEffect(() => {
    const layers = eyeRoot.userData.layers
    const clipPlanes = useClip ? [clipPlane.current] : null
    const focusDepth = peeledCount

    EYE_LAYERS.forEach((layer, layerIndex) => {
      const g = layers[layer.id]
      if (!g) return

      const peeledBack = layerIndex < focusDepth
      const active = activeLayer === layer.id
      const affected = affectedLayers.includes(layer.id)

      g.visible = true

      g.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((mat) => {
          if (!(mat instanceof THREE.MeshStandardMaterial)) {
            if (mat) mat.visible = true
            return
          }

          applyLayerMaterial(
            mat,
            layer.id,
            layerIndex,
            focusDepth,
            viewMode,
            showGhostShells,
            {
              active,
              affected,
              highlight: highlightCondition,
              clipPlanes,
              focusTeaching:
                focusDepth > 0 ||
                !!activeLayer ||
                (highlightCondition && affectedLayers.length > 0),
              meshName: obj.name,
            },
          )

          if (obj.name === 'NetraSim_optic_nerve_stem') {
            applyOpticNerveStemMaterial(mat)
            if (active) {
              mat.emissiveIntensity = 0.45
            }
          }

          if (peeledBack && !showGhostShells) {
            mat.opacity = 0
            mat.transparent = true
            mat.depthWrite = false
          }
        })
      })
    })

    EYE_LAYERS.forEach((layer, layerIndex) => {
      const g = layers[layer.id]
      if (!g) return
      g.position.copy(computeLayerPeelOffset(layerIndex, focusDepth, viewMode))
    })

    if (layers.outer) {
      layers.outer.position.copy(computeOuterPeelOffset(focusDepth, viewMode))
      const showOuter = focusDepth === 0
      layers.outer.visible = showOuter || showGhostShells
      layers.outer.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((mat) => {
          if (!(mat instanceof THREE.MeshStandardMaterial)) return
          const opacity =
            showOuter ? OUTER_SHELL_BASE.opacity : showGhostShells ? 0.15 : 0
          mat.opacity = opacity
          mat.transparent = opacity < 1
          mat.depthWrite = opacity > 0.15
          mat.visible = opacity > 0
          mat.clippingPlanes = clipPlanes
          mat.clipShadows = !!clipPlanes
        })
      })
    }
  }, [
    peeledCount,
    activeLayer,
    affectedLayers,
    highlightCondition,
    viewMode,
    showGhostShells,
    useClip,
    eyeRoot,
  ])

  return (
    <primitive
      ref={rootRef}
      object={eyeRoot}
    />
  )
}

useGLTF.preload(EYE_GLB_PATH)
