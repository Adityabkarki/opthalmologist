import type { EyeLayerId } from './eyeLayers'

/** Mesh name patterns in VH_F_Eye_R.glb (HuBMAP / Visible Human, CC BY 4.0) */
export const GLB_LAYER_PATTERNS: Record<EyeLayerId, RegExp[]> = {
  cornea: [/cornea/i, /corneo_scleral/i],
  iris: [
    /iris/i,
    /pupil/i,
    /aqueous_humor/i,
    /trabecular/i,
    /schlemm/i,
  ],
  lens: [/lens/i, /suspensory_ligament/i],
  vitreous: [/vitreous/i],
  retina: [/retina/i, /ora_serrata/i, /fovea/i, /macula/i],
  choroid: [
    /optic_choroid/i,
    /choroid/i,
    /ciliary_body/i,
    /ciliary_process/i,
    /ciliary_muscle/i,
  ],
  opticNerve: [/optic_disc/i, /optic_nerve/i],
}

/** Shown until cornea is peeled */
export const GLB_OUTER_PATTERNS = [/sclera/i, /conjunctiva/i, /eyelid/i]

export const EYE_GLB_PATH = `${import.meta.env.BASE_URL}models/VH_F_Eye_R.glb`

export function matchLayerFromMeshName(name: string): EyeLayerId | 'outer' | 'extra' {
  const n = name.toLowerCase()

  if (/optic_choroid/i.test(n)) return 'choroid'
  if (/optic_disc|optic_nerve/i.test(n)) return 'opticNerve'

  for (const [layerId, patterns] of Object.entries(GLB_LAYER_PATTERNS) as [
    EyeLayerId,
    RegExp[],
  ][]) {
    if (patterns.some((p) => p.test(n))) return layerId
  }
  if (GLB_OUTER_PATTERNS.some((p) => p.test(n))) return 'outer'
  return 'extra'
}
