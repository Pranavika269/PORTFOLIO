import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls, Stars, MeshDistortMaterial, Environment } from '@react-three/drei'

function Core() {
  return (
    <Float speed={1.35} rotationIntensity={0.45} floatIntensity={0.8}>
      <mesh>
        <icosahedronGeometry args={[1.55, 5]} />
        <MeshDistortMaterial color="#24d9f2" roughness={0.18} metalness={0.72} distort={0.32} speed={1.7} />
      </mesh>
      <mesh scale={1.72}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#6d7cff" wireframe transparent opacity={0.34} />
      </mesh>
    </Float>
  )
}

function Rings() {
  return (
    <group rotation={[1.05, 0.2, -0.35]}>
      {[2.25, 2.65].map((r, i) => (
        <mesh key={r}>
          <torusGeometry args={[r, i ? 0.012 : 0.018, 12, 180]} />
          <meshBasicMaterial color={i ? '#9a7bff' : '#23d9f2'} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  )
}

export default function Scene() {
  return (
    <div className="scene-wrap" aria-label="Animated 3D abstract technology object">
      <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.7]}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.1} />
          <pointLight position={[4, 4, 5]} intensity={32} color="#36d9ff" />
          <pointLight position={[-4, -2, 3]} intensity={20} color="#755cff" />
          <Stars radius={75} depth={45} count={1800} factor={2.4} saturation={0.4} fade speed={0.7} />
          <Core />
          <Rings />
          <Environment preset="city" />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
        </Suspense>
      </Canvas>
    </div>
  )
}
