import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function WavePlane() {
  const mesh = useRef()
  const geo = useRef()

  const { positions, originalY } = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(20, 12, 40, 25)
    geometry.rotateX(-Math.PI / 2)
    const pos = geometry.attributes.position
    const origY = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      origY[i] = pos.getY(i)
    }
    return { positions: pos, originalY: origY }
  }, [])

  useFrame((state) => {
    if (!geo.current) return
    const time = state.clock.elapsedTime
    const pos = geo.current.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      pos.setY(
        i,
        originalY[i] +
          Math.sin(x * 0.5 + time * 0.6) * 0.35 +
          Math.sin(z * 0.4 + time * 0.5) * 0.25
      )
    }
    pos.needsUpdate = true
    geo.current.computeVertexNormals()
  })

  return (
    <mesh ref={mesh} position={[0, -1.5, 0]}>
      <planeGeometry ref={geo} args={[20, 12, 40, 25]} />
      <meshBasicMaterial
        color="#2563EB"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  )
}

function FloatingOrbs() {
  const orbsData = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 6,
      ],
      scale: 0.15 + Math.random() * 0.25,
      speed: 0.3 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
    })),
  [])

  const refs = useRef(orbsData.map(() => React.createRef()))

  useFrame((state) => {
    refs.current.forEach((ref, i) => {
      if (ref.current) {
        ref.current.position.y =
          orbsData[i].position[1] +
          Math.sin(state.clock.elapsedTime * orbsData[i].speed + orbsData[i].offset) * 0.5
      }
    })
  })

  return (
    <>
      {orbsData.map((orb, i) => (
        <mesh
          key={i}
          ref={refs.current[i]}
          position={orb.position}
          scale={orb.scale}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
      ))}
    </>
  )
}

export default function MeshWave() {
  return (
    <Canvas
      camera={{ position: [0, 5, 8], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 5, 5]} intensity={1} color="#2563EB" />
      <WavePlane />
      <FloatingOrbs />
    </Canvas>
  )
}
