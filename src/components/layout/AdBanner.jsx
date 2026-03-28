'use client'
import { useState, useEffect } from 'react'
import { bannerAds } from '../../data/ads'

export default function AdBanner() {
  const [adIndex, setAdIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAdIndex(prev => (prev + 1) % bannerAds.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const ad = bannerAds[adIndex]

  return (
    <div className="ad-garish">
      <div className="bg-gray-900/90 px-3 py-1.5 text-center">
        <div className="text-[11px] font-black text-yellow-300 tracking-wide">
          {ad.headline}
        </div>
        <div className="text-[9px] text-gray-400">
          {ad.subtext}
        </div>
        <div className="text-[8px] text-gray-600 mt-0.5">
          AD • Sponsored • Definitely Not A Scam
        </div>
      </div>
    </div>
  )
}
