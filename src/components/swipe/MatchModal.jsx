'use client'
import { useEffect, useState } from 'react'

const confettiColors = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#EF4444', '#3B82F6']

function ConfettiPiece({ index }) {
  const color = confettiColors[index % confettiColors.length]
  const left = Math.random() * 100
  const delay = Math.random() * 1.5
  const rotation = Math.random() * 360
  const size = 6 + Math.random() * 10

  return (
    <div
      className="confetti-piece"
      style={{
        left: `${left}%`,
        top: '-10px',
        animationDelay: `${delay}s`,
        backgroundColor: color,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        transform: `rotate(${rotation}deg)`,
      }}
    />
  )
}

export default function MatchModal({ dog, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 50)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      {/* Confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <ConfettiPiece key={i} index={i} />
        ))}
      </div>

      <div
        className={`relative z-10 mx-6 max-w-sm w-full text-center transition-all duration-500 ${
          visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        <div className="bg-gradient-to-br from-brand-purple to-brand-pink rounded-3xl p-8 shadow-2xl">
          <div className="text-6xl mb-4">💕</div>
          <h2 className="text-3xl font-black mb-2">It&apos;s a Match!</h2>
          <p className="text-white/80 mb-4">
            You and <span className="font-bold">{dog.name}</span> have disrupted the dating paradigm!
          </p>

          <div className="bg-white/10 rounded-xl p-4 mb-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center text-4xl mb-2">
              🐕
            </div>
            <div className="font-bold">{dog.name}</div>
            <div className="text-xs text-white/60">{dog.breed} • {dog.group}</div>
          </div>

          <div className="space-y-2">
            <button
              onClick={onClose}
              className="w-full py-3 bg-white text-brand-purple font-bold rounded-xl hover:bg-white/90 transition-all"
            >
              Send a Treat 🦴
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
            >
              Keep Swiping
            </button>
          </div>

          <p className="text-[9px] text-white/40 mt-4">
            * Treat delivery powered by blockchain. Estimated arrival: 6-8 business lightyears.
          </p>
        </div>
      </div>
    </div>
  )
}
