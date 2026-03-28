'use client'
import { useState } from 'react'
import SwipeStack from './SwipeStack'
import MatchModal from './MatchModal'
import InterstitialAd from '../branding/InterstitialAd'

export default function SwipeView({ dogs }) {
  const [matchDog, setMatchDog] = useState(null)
  const [swipeCount, setSwipeCount] = useState(0)
  const [showAd, setShowAd] = useState(false)

  const handleSwipeCount = () => {
    const newCount = swipeCount + 1
    setSwipeCount(newCount)
    if (newCount % 5 === 0) {
      setShowAd(true)
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <SwipeStack
        dogs={dogs}
        onMatch={(dog) => setMatchDog(dog)}
        onSwipeCount={handleSwipeCount}
      />

      {/* Swipe counter */}
      <div className="text-center text-[10px] text-gray-500 pb-1">
        {swipeCount} swipes today • {Math.floor(swipeCount * 0.3)} potential matches
      </div>

      {matchDog && (
        <MatchModal dog={matchDog} onClose={() => setMatchDog(null)} />
      )}

      {showAd && (
        <InterstitialAd onClose={() => setShowAd(false)} />
      )}
    </div>
  )
}
