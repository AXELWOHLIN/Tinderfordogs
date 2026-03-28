'use client'
import { useState, useCallback } from 'react'
import DogCard from './DogCard'
import { useSwipe } from '../../hooks/useSwipe'

export default function SwipeStack({ dogs, onMatch, onSwipeCount }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleSwipeLeft = useCallback(() => {
    setCurrentIndex(prev => prev + 1)
    onSwipeCount?.()
  }, [onSwipeCount])

  const handleSwipeRight = useCallback(() => {
    const dog = dogs[currentIndex]
    if (dog && Math.random() < 0.3) {
      onMatch?.(dog)
    }
    setCurrentIndex(prev => prev + 1)
    onSwipeCount?.()
  }, [currentIndex, dogs, onMatch, onSwipeCount])

  const { offset, direction, handlers } = useSwipe(handleSwipeLeft, handleSwipeRight)

  if (currentIndex >= dogs.length) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="text-6xl mb-4 animate-float">🐾</div>
        <h2 className="text-2xl font-black mb-2">No More Dogs!</h2>
        <p className="text-gray-400 text-sm mb-4">
          You&apos;ve swiped through all available dogs in your area.
          Our AI is generating more using quantum computing...
        </p>
        <button
          onClick={() => setCurrentIndex(0)}
          className="px-6 py-3 bg-gradient-to-r from-brand-purple to-brand-pink rounded-xl font-bold hover:opacity-90 transition-all"
        >
          Reset & Swipe Again 🔄
        </button>
      </div>
    )
  }

  const visibleDogs = dogs.slice(currentIndex, currentIndex + 3)

  return (
    <div className="flex-1 flex flex-col">
      {/* Card stack */}
      <div className="flex-1 relative mx-4 my-3">
        {visibleDogs.map((dog, i) => {
          const isTop = i === 0
          const scale = 1 - i * 0.04
          const translateY = i * 8

          let cardStyle = {
            transform: `scale(${scale}) translateY(${translateY}px)`,
            zIndex: 3 - i,
            transition: isTop ? 'none' : 'transform 0.3s ease',
          }

          if (isTop) {
            const rotation = offset.x * 0.08
            cardStyle = {
              transform: `translateX(${offset.x}px) translateY(${offset.y * 0.3}px) rotate(${rotation}deg) scale(${scale})`,
              zIndex: 3,
              cursor: 'grab',
              transition: offset.x === 0 && offset.y === 0 ? 'transform 0.3s ease' : 'none',
            }
          }

          return (
            <DogCard
              key={dog.id}
              dog={dog}
              style={cardStyle}
              direction={isTop ? direction : null}
              handlers={isTop ? handlers : {}}
              isTop={isTop}
            />
          )
        })}
      </div>

      {/* Action buttons */}
      <div className="flex justify-center gap-6 pb-3 px-4">
        <button
          onClick={handleSwipeLeft}
          className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-2xl hover:bg-red-500/40 active:scale-90 transition-all"
        >
          ✕
        </button>
        <button
          onClick={() => {/* Super like - does nothing */}}
          className="w-12 h-12 rounded-full bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center text-xl hover:bg-blue-500/40 active:scale-90 transition-all self-center"
        >
          ⭐
        </button>
        <button
          onClick={handleSwipeRight}
          className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center text-2xl hover:bg-green-500/40 active:scale-90 transition-all"
        >
          ❤️
        </button>
      </div>
    </div>
  )
}
