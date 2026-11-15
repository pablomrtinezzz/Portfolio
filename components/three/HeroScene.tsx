'use client'
/// <reference types="@react-three/fiber" />

/**
 * HeroScene — React Three Fiber canvas for the hero background.
 * Import this component via next/dynamic with ssr:false to avoid hydration errors.
 *
 * HOW IT WORKS:
 *  1. <Canvas> mounts a WebGL renderer filling the parent div
 *  2. <Stars> from drei renders ~3000 distant star particles
 *  3. <FloatingGeometry> is a wireframe torus-knot that slowly rotates
 *  4. <ParticleField> adds a sparse cloud of cyan dots in 3D space
 *  5. Two colored point lights give the geometry a cyan/teal rim
 */

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.08
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.12
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.4, 0.35, 200, 32]} />
        <meshStandardMaterial
          color="#00d4ff"
          wireframe
          transparent
          opacity={0.12}
          emissive="#00d4ff"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  )
}

/** Deterministic PRNG so the particle cloud is identical on every render (pure). */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const PARTICLE_COUNT = 1500
const PARTICLE_POSITIONS = (() => {
  const random = mulberry32(42)
  const positions = new Float32Array(PARTICLE_COUNT * 3)
  for (let i = 0; i < positions.length; i++) positions[i] = (random() - 0.5) * 22
  return positions
})()

function ParticleField() {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(PARTICLE_POSITIONS, 3))
    return geo
  }, [])

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.025,
        color: '#00d4ff',
        transparent: true,
        opacity: 0.35,
        sizeAttenuation: true,
      }),
    [],
  )

  const pointsRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        className="!absolute inset-0"
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.15} />
        <pointLight position={[8, 8, 8]} intensity={2} color="#00d4ff" />
        <pointLight position={[-8, -8, -8]} intensity={1} color="#00f5d4" />

        <Stars
          radius={80}
          depth={60}
          count={2500}
          factor={3}
          saturation={0}
          fade
          speed={0.4}
        />

        <FloatingGeometry />
        <ParticleField />
      </Canvas>
    </div>
  )
}
