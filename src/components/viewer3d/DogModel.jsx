'use client'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function DogPrimitive({ color = '#D4A574', scale = 1 }) {
  const groupRef = useRef()

  return (
    <group ref={groupRef} scale={scale}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.8, 0.9, 0.9]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Head */}
      <mesh position={[1.1, 1.0, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Snout */}
      <mesh position={[1.55, 0.9, 0]}>
        <boxGeometry args={[0.35, 0.25, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Nose */}
      <mesh position={[1.73, 0.95, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Left Eye */}
      <mesh position={[1.3, 1.15, 0.25]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Left Eye Shine */}
      <mesh position={[1.33, 1.18, 0.3]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Right Eye */}
      <mesh position={[1.3, 1.15, -0.25]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Right Eye Shine */}
      <mesh position={[1.33, 1.18, -0.3]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Left Ear */}
      <mesh position={[0.95, 1.5, 0.3]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Right Ear */}
      <mesh position={[0.95, 1.5, -0.3]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Front Left Leg */}
      <mesh position={[0.6, -0.1, 0.3]}>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Front Right Leg */}
      <mesh position={[0.6, -0.1, -0.3]}>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Back Left Leg */}
      <mesh position={[-0.6, -0.1, 0.3]}>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Back Right Leg */}
      <mesh position={[-0.6, -0.1, -0.3]}>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Tail */}
      <mesh position={[-1.1, 0.9, 0]} rotation={[0, 0, -0.8]}>
        <cylinderGeometry args={[0.06, 0.03, 0.6, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Tongue */}
      <mesh position={[1.6, 0.75, 0.05]}>
        <boxGeometry args={[0.15, 0.04, 0.1]} />
        <meshStandardMaterial color="#FF6B8A" />
      </mesh>
    </group>
  )
}

export default function DogModel({ color, scale, autoRotate }) {
  const groupRef = useRef()

  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group ref={groupRef}>
      <DogPrimitive color={color} scale={scale} />
    </group>
  )
}
