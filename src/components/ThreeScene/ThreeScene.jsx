import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Torus, Octahedron, Icosahedron, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

/** Slowly drifting ring made of two nested tori, tilted for depth. */
function Rings() {
  const group = useRef(null)
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.05
  })
  return (
    <group ref={group} rotation={[0.6, 0.3, 0]}>
      <Torus args={[2.6, 0.012, 16, 100]}>
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.5} />
      </Torus>
      <Torus args={[3.1, 0.008, 16, 100]} rotation={[0.4, 0, 0]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </Torus>
    </group>
  )
}

function FloatingShape({ position, color, geometry, scale = 1, speed = 1 }) {
  const Geo = geometry
  return (
    <Float speed={speed} rotationIntensity={1.1} floatIntensity={1.6}>
      <Geo args={[0.42 * scale, 0]} position={position}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.6}
          wireframe={false}
        />
      </Geo>
    </Float>
  )
}

/** Small floating "code" glyphs represented as thin glowing bars — an abstract nod to tech elements. */
function CodeBits() {
  const bits = useMemo(
    () => [
      { pos: [-2.6, 1.1, -0.6], w: 0.5, rot: 0.3 },
      { pos: [2.5, -0.6, -0.4], w: 0.32, rot: -0.4 },
      { pos: [-1.9, -1.3, 0.4], w: 0.4, rot: 0.15 },
      { pos: [2.1, 1.5, 0.2], w: 0.28, rot: -0.2 },
    ],
    []
  )
  return (
    <>
      {bits.map((b, i) => (
        <Float key={i} speed={0.8 + i * 0.15} floatIntensity={1.2} rotationIntensity={0.6}>
          <mesh position={b.pos} rotation={[0, 0, b.rot]}>
            <planeGeometry args={[b.w, 0.045]} />
            <meshBasicMaterial color="#93c5fd" transparent opacity={0.55} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function ParallaxRig({ children }) {
  const group = useRef(null)
  useFrame((state) => {
    if (!group.current) return
    const { pointer } = state
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.25, 0.04)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.15, 0.04)
  })
  return <group ref={group}>{children}</group>
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#7c3aed" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#22d3ee" />

      <ParallaxRig>
        <Rings />
        <FloatingShape position={[-2.4, 1.3, 0]} color="#7c3aed" geometry={Octahedron} scale={1} speed={1.1} />
        <FloatingShape position={[2.4, -1.1, -0.5]} color="#22d3ee" geometry={Icosahedron} scale={0.9} speed={0.9} />
        <FloatingShape position={[1.7, 1.6, -1]} color="#2563eb" geometry={Octahedron} scale={0.55} speed={1.4} />
        <CodeBits />
        <Sparkles count={70} scale={[7, 5, 4]} size={2.4} speed={0.3} color="#a78bfa" opacity={0.6} />
      </ParallaxRig>
    </>
  )
}

export default function ThreeScene({ reducedMotion }) {
  if (reducedMotion) {
    // Static, non-animated ambient glow — no Canvas / WebGL work at all.
    return <div className="three-scene-static" aria-hidden="true" />
  }

  return (
    <Canvas
      className="three-scene-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
