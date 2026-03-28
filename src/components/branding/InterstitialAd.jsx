'use client'
import { useState, useEffect } from 'react'
import { interstitialAds } from '../../data/ads'

export default function InterstitialAd({ onClose }) {
  const [countdown, setCountdown] = useState(5)
  const [ad] = useState(() =>
    interstitialAds[Math.floor(Math.random() * interstitialAds.length)]
  )

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative mx-4 max-w-sm w-full rounded-2xl overflow-hidden">
        {/* Garish background */}
        <div className="ad-garish p-1">
          <div className="bg-gray-900 rounded-xl p-6 text-center">
            {/* Dodge close button */}
            <div className="absolute top-3 right-3">
              {countdown > 0 ? (
                <span className="text-xs text-gray-500 bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center">
                  {countdown}
                </span>
              ) : (
                <button
                  onClick={onClose}
                  className="dodge-button text-xs text-gray-500 bg-gray-800 hover:bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="text-4xl mb-3">⚠️</div>
            <h2 className="text-xl font-black text-yellow-400 mb-2">
              {ad.headline}
            </h2>
            <p className="text-gray-300 text-sm mb-4">
              {ad.subtext}
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-lg text-sm animate-pulse hover:from-red-600 hover:to-pink-600 transition-all"
            >
              {ad.cta}
            </button>
            <p className="text-[9px] text-gray-600 mt-3 leading-tight">
              {ad.fine_print}
            </p>
            <p className="text-[8px] text-gray-700 mt-1">
              AD • Sponsored by PawSwipe™ Totally Legitimate Advertising Network
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
