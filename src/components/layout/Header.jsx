'use client'
import ValuationCounter from '../branding/ValuationCounter'
import BuzzwordTicker from '../branding/BuzzwordTicker'

export default function Header() {
  return (
    <header className="bg-brand-dark/95 backdrop-blur-md border-b border-brand-purple/20">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <div>
            <h1 className="text-lg font-black bg-gradient-to-r from-brand-pink to-brand-purple bg-clip-text text-transparent leading-tight">
              PawSwipe
            </h1>
            <span className="text-[9px] text-brand-gold/60 uppercase tracking-wider">
              $1B Startup™
            </span>
          </div>
        </div>
        <ValuationCounter />
      </div>
      <BuzzwordTicker />
    </header>
  )
}
