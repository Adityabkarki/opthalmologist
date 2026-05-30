import { useEffect, useRef } from 'react'
import { OrbitControls as DreiOrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'

interface CameraControlsProps {
  allowAutoRotate?: boolean
}

/** Free orbit: horizontal + vertical spin, right-drag pan, scroll zoom */
export function CameraControls({ allowAutoRotate = false }: CameraControlsProps) {
  const ref = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()

  useEffect(() => {
    camera.position.set(0, 0.05, 3.2)
    camera.lookAt(0, 0, 0)
  }, [camera])

  return (
    <DreiOrbitControls
      ref={ref}
      makeDefault
      target={[0, 0, 0]}
      enableRotate
      enableZoom
      enablePan
      screenSpacePanning
      panSpeed={0.7}
      rotateSpeed={0.9}
      zoomSpeed={0.9}
      minDistance={1.2}
      maxDistance={6}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI - 0.2}
      minAzimuthAngle={-Infinity}
      maxAzimuthAngle={Infinity}
      autoRotate={allowAutoRotate}
      autoRotateSpeed={0.25}
      enableDamping
      dampingFactor={0.06}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN,
      }}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      onStart={() => {
        if (ref.current) ref.current.autoRotate = false
      }}
    />
  )
}
