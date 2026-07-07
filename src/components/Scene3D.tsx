'use client'

import { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, Environment, ContactShadows, Float, Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

function AvatarModel({ scrollProgress }: { scrollProgress: number }) {
  const { scene } = useGLTF('/models/avatar.glb')
  const modelRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()

  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true
          child.receiveShadow = true
        }
      })
    }
  }, [scene])

  useFrame((state) => {
    if (!modelRef.current) return

    const t = state.clock.getElapsedTime()

    // Cinematic entrance: model fades in and scales up
    const entranceScale = THREE.MathUtils.lerp(0, 1, Math.min(scrollProgress * 3, 1))
    const entranceOpacity = THREE.MathUtils.lerp(0, 1, Math.min(scrollProgress * 2, 1))

    // Rotation tied to scroll
    const targetRotationY = scrollProgress * Math.PI * 0.5 + Math.sin(t * 0.3) * 0.05

    // Position: starts centered, moves left as products appear
    const targetX = THREE.MathUtils.lerp(0, -viewport.width * 0.15, Math.max(0, (scrollProgress - 0.3) * 2))
    const targetY = THREE.MathUtils.lerp(-0.5, 0, scrollProgress)

    // Floating effect
    const floatY = Math.sin(t * 0.8) * 0.05

    modelRef.current.scale.setScalar(entranceScale * 1.5)
    modelRef.current.rotation.y = THREE.MathUtils.lerp(
      modelRef.current.rotation.y,
      targetRotationY,
      0.05
    )
    modelRef.current.position.x = THREE.MathUtils.lerp(
      modelRef.current.position.x,
      targetX,
      0.05
    )
    modelRef.current.position.y = THREE.MathUtils.lerp(
      modelRef.current.position.y,
      targetY + floatY,
      0.05
    )

    // Apply opacity to materials
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const material = child.material as THREE.MeshStandardMaterial
        material.transparent = true
        material.opacity = entranceOpacity
      }
    })
  })

  return (
    <group ref={modelRef}>
      <primitive object={scene} />
    </group>
  )
}

function FloatingTShirt({ 
  color, 
  position, 
  rotation, 
  scrollProgress,
  delay 
}: { 
  color: string
  position: [number, number, number]
  rotation: [number, number, number]
  scrollProgress: number
  delay: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()

    // Appear after scroll threshold
    const appearProgress = Math.max(0, (scrollProgress - 0.2 - delay) * 3)
    const scale = THREE.MathUtils.lerp(0, 1, Math.min(appearProgress, 1))

    meshRef.current.scale.setScalar(scale)
    meshRef.current.rotation.x = rotation[0] + Math.sin(t * 0.5 + delay * 10) * 0.1
    meshRef.current.rotation.y = rotation[1] + t * 0.3 + delay * 5
    meshRef.current.rotation.z = rotation[2] + Math.cos(t * 0.4 + delay * 8) * 0.05

    // Orbit around center
    const orbitRadius = 2.5
    const orbitSpeed = 0.2
    const angle = t * orbitSpeed + delay * Math.PI * 0.5
    meshRef.current.position.x = Math.cos(angle) * orbitRadius
    meshRef.current.position.z = Math.sin(angle) * orbitRadius
    meshRef.current.position.y = position[1] + Math.sin(t * 0.6 + delay * 3) * 0.3
  })

  return (
    <mesh ref={meshRef} position={position} castShadow>
      <boxGeometry args={[0.8, 1, 0.05]} />
      <meshStandardMaterial
        color={color}
        roughness={0.7}
        metalness={0.1}
      />
    </mesh>
  )
}

function ParticleField({ scrollProgress }: { scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 200

  const positions = new Float32Array(particleCount * 3)
  const sizes = new Float32Array(particleCount)

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    sizes[i] = Math.random() * 0.02 + 0.005
  }

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.02
    pointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.1
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#C8956C"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  )
}

function CinematicLighting({ scrollProgress }: { scrollProgress: number }) {
  const spotLightRef = useRef<THREE.SpotLight>(null)

  useFrame((state) => {
    if (!spotLightRef.current) return
    const t = state.clock.getElapsedTime()

    // Spotlight follows scroll
    const intensity = THREE.MathUtils.lerp(2, 5, scrollProgress)
    spotLightRef.current.intensity = intensity
    spotLightRef.current.position.x = Math.sin(t * 0.3) * 3
    spotLightRef.current.position.z = Math.cos(t * 0.3) * 3 + 5
  })

  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight
        ref={spotLightRef}
        position={[0, 8, 5]}
        angle={0.4}
        penumbra={0.8}
        intensity={3}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-5, 3, -5]} intensity={0.5} color="#C8956C" />
      <pointLight position={[5, 2, 3]} intensity={0.3} color="#ffffff" />
    </>
  )
}

function CameraController({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree()

  useFrame(() => {
    // Camera orbits based on scroll
    const angle = scrollProgress * Math.PI * 0.3
    const radius = 5
    const targetX = Math.sin(angle) * radius
    const targetZ = Math.cos(angle) * radius
    const targetY = THREE.MathUtils.lerp(1.5, 2.5, scrollProgress)

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.03)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.03)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.03)
    camera.lookAt(0, 0.8, 0)
  })

  return null
}

export default function Scene3D({ scrollProgress }: { scrollProgress: number }) {
  return (
    <div className="canvas-container">
      <Canvas
        shadows
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        <Suspense fallback={null}>
          <fog attach="fog" args={['#0A0A0A', 5, 20]} />

          <CinematicLighting scrollProgress={scrollProgress} />
          <CameraController scrollProgress={scrollProgress} />

          <AvatarModel scrollProgress={scrollProgress} />

          <FloatingTShirt
            color="#111111"
            position={[2, 1, 0]}
            rotation={[0.2, 0, 0.1]}
            scrollProgress={scrollProgress}
            delay={0}
          />
          <FloatingTShirt
            color="#F5F5F5"
            position={[-2, 0.5, 1]}
            rotation={[-0.1, 0.5, -0.1]}
            scrollProgress={scrollProgress}
            delay={0.15}
          />
          <FloatingTShirt
            color="#1A1A1A"
            position={[1, 1.5, -1]}
            rotation={[0.3, -0.2, 0.2]}
            scrollProgress={scrollProgress}
            delay={0.3}
          />
          <FloatingTShirt
            color="#E8E8E8"
            position={[-1.5, 0.8, -2]}
            rotation={[-0.2, 0.8, -0.15]}
            scrollProgress={scrollProgress}
            delay={0.45}
          />

          <ParticleField scrollProgress={scrollProgress} />

          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />

          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  )
}
