'use client'
import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Html } from '@react-three/drei'
import DogModel from './DogModel'

const coatColors = [
  { name: 'Golden', color: '#D4A574' },
  { name: 'Chocolate', color: '#8B4513' },
  { name: 'White', color: '#F5F5DC' },
  { name: 'Black', color: '#2D2D2D' },
  { name: 'Red', color: '#C45C3C' },
  { name: 'Gray', color: '#808080' },
]

function LoadingFallback() {
  return (
    <Html center>
      <div className="text-white text-sm animate-pulse">Loading 3D Dog...</div>
    </Html>
  )
}

export default function DogViewer() {
  const [color, setColor] = useState('#D4A574')
  const [scale, setScale] = useState(1)
  const [autoRotate, setAutoRotate] = useState(true)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Canvas */}
      <div className="flex-1 relative bg-gradient-to-b from-brand-dark to-brand-purple/10 rounded-xl mx-3 mt-3 overflow-hidden border border-brand-purple/20">
        <Canvas
          camera={{ position: [4, 3, 4], fov: 45 }}
          style={{ touchAction: 'none' }}
        >
          <Suspense fallback={<LoadingFallback />}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
            <pointLight position={[-3, 3, -3]} intensity={0.5} color="#8B5CF6" />

            <DogModel color={color} scale={scale} autoRotate={autoRotate} />

            {/* Ground plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
              <circleGeometry args={[3, 32]} />
              <meshStandardMaterial color="#2D1B4E" transparent opacity={0.5} />
            </mesh>

            <OrbitControls
              enablePan={false}
              minDistance={2}
              maxDistance={10}
              target={[0, 0.5, 0]}
            />
            <Environment preset="sunset" />
          </Suspense>
        </Canvas>

        {/* Labels */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1.5">
          <div className="text-[10px] text-brand-gold font-bold">3D DOG VIEWER™</div>
          <div className="text-[8px] text-gray-400">Powered by Quantum Rendering</div>
        </div>

        <div className="absolute bottom-3 left-3 text-[9px] text-gray-500">
          Drag to rotate • Scroll to zoom
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 py-3 space-y-3">
        {/* Coat Color */}
        <div>
          <label className="text-xs font-semibold text-gray-300 mb-1.5 block">
            🎨 Coat Color
          </label>
          <div className="flex gap-2">
            {coatColors.map(c => (
              <button
                key={c.name}
                onClick={() => setColor(c.color)}
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  color === c.color
                    ? 'border-brand-pink scale-110 shadow-lg'
                    : 'border-white/20 hover:border-white/40'
                }`}
                style={{ backgroundColor: c.color }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Size Slider */}
        <div>
          <label className="text-xs font-semibold text-gray-300 mb-1.5 block">
            📏 Size: {(scale * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Auto Rotate Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-300">🔄 Auto Rotate</span>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`w-12 h-6 rounded-full transition-all ${
              autoRotate ? 'bg-brand-purple' : 'bg-white/10'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                autoRotate ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
