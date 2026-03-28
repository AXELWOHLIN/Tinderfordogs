'use client'
import { useState, useEffect } from 'react'

export default function ValuationCounter() {
  const [valuation, setValuation] = useState(1000000000)

  useEffect(() => {
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 50000) + 1000
      setValuation(prev => prev + increment)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatted = valuation.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  })

  return (
    <div className="text-center">
      <div className="text-[10px] uppercase tracking-widest text-brand-pink/70">
        Current Valuation
      </div>
      <div className="text-sm font-bold text-green-400 tabular-nums animate-pulse-green">
        {formatted}
      </div>
    </div>
  )
}
