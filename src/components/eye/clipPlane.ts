import * as THREE from 'three'

/** Sagittal plane through eye (local Y = up/down on sliced view) */
export function updateCutPlane(
  plane: THREE.Plane,
  root: THREE.Object3D,
  cutAmount: number,
) {
  const normal = new THREE.Vector3(0, 1, 0)
    .applyQuaternion(root.quaternion)
    .normalize()
  const point = new THREE.Vector3(0, cutAmount * 0.12, 0).applyMatrix4(
    root.matrixWorld,
  )
  plane.setFromNormalAndCoplanarPoint(normal, point)
}
