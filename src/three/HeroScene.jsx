import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

// Particle field
function Particles({ count = 120 }) {
  const mesh = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03
      mesh.current.rotation.x = state.clock.elapsedTime * 0.015
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#38BDF8"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

// Monitor/laptop screen face
function MonitorScreen() {
  return (
    <group>
      {/* Monitor body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3.2, 2.1, 0.1]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Screen bezel */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[3.0, 1.9, 0.02]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      {/* Screen content - glowing */}
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[2.8, 1.7, 0.01]} />
        <meshStandardMaterial
          color="#0F172A"
          emissive="#0F172A"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Header bar */}
      <mesh position={[0, 0.65, 0.09]}>
        <boxGeometry args={[2.8, 0.22, 0.005]} />
        <meshStandardMaterial color="#1E293B" emissive="#1E293B" emissiveIntensity={0.3} />
      </mesh>

      {/* Nav dots */}
      {[-0.3, -0.15, 0].map((x, i) => (
        <mesh key={i} position={[x + 1.15, 0.65, 0.1]}>
          <circleGeometry args={[0.03, 16]} />
          <meshStandardMaterial
            color={['#EF4444', '#F59E0B', '#22C55E'][i]}
            emissive={['#EF4444', '#F59E0B', '#22C55E'][i]}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Hero text block - glowing lines */}
      <mesh position={[-0.7, 0.3, 0.09]}>
        <boxGeometry args={[1.0, 0.08, 0.005]} />
        <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.45, 0.18, 0.09]}>
        <boxGeometry args={[1.5, 0.06, 0.005]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.6, 0.08, 0.09]}>
        <boxGeometry args={[1.2, 0.06, 0.005]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
      </mesh>

      {/* Body text lines */}
      {[-0.1, -0.22, -0.34].map((y, i) => (
        <mesh key={i} position={[-0.3 - i * 0.05, y, 0.09]}>
          <boxGeometry args={[1.8 - i * 0.1, 0.04, 0.004]} />
          <meshStandardMaterial color="#334155" emissive="#334155" emissiveIntensity={0.4} />
        </mesh>
      ))}

      {/* CTA button */}
      <mesh position={[-0.8, -0.5, 0.09]}>
        <boxGeometry args={[0.55, 0.15, 0.01]} />
        <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={1.0} />
      </mesh>
      <mesh position={[-0.15, -0.5, 0.09]}>
        <boxGeometry args={[0.45, 0.15, 0.01]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>

      {/* Monitor stand */}
      <mesh position={[0, -1.15, -0.05]}>
        <boxGeometry args={[0.15, 0.2, 0.08]} />
        <meshStandardMaterial color="#1E293B" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.3, -0.05]}>
        <boxGeometry args={[0.7, 0.05, 0.25]} />
        <meshStandardMaterial color="#1E293B" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

// Blueprint grid overlay (subtle)
function BlueprintGrid() {
  const mesh = useRef()
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = -Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.1) * 0.05
    }
  })
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -2.5, -2]}>
      <planeGeometry args={[18, 14, 20, 14]} />
      <meshBasicMaterial
        color="#2563EB"
        wireframe
        transparent
        opacity={0.06}
      />
    </mesh>
  )
}

function Scene({ mouseX, mouseY }) {
  const groupRef = useRef()

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (mouseX * 0.3 - groupRef.current.rotation.y) * 0.05
      groupRef.current.rotation.x += (-mouseY * 0.2 - groupRef.current.rotation.x) * 0.05
    }
  })

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[-4, 3, 4]} intensity={2.5} color="#2563EB" />
      <pointLight position={[4, -2, 3]} intensity={1.5} color="#38BDF8" />
      <pointLight position={[0, 4, 2]} intensity={0.8} color="#FFFFFF" />

      <Particles />
      <BlueprintGrid />

      <group ref={groupRef}>
        <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.6}>
          <MonitorScreen />
        </Float>
      </group>
    </>
  )
}

export default function HeroScene({ mouseX = 0, mouseY = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
    >
      <Scene mouseX={mouseX} mouseY={mouseY} />
    </Canvas>
  )
}
