'use client'

const buzzwords = [
  "AI-Powered 🤖",
  "Web3-Adjacent ⛓️",
  "Blockchain-Compatible 📊",
  "Quantum-Ready ⚛️",
  "Disrupting Pet Care 💥",
  "Series Z Funded 💰",
  "10,000x ARR Growth 📈",
  "Metaverse-Native 🌐",
  "GPT-Enhanced 🧠",
  "Cloud-First ☁️",
  "Zero-Knowledge Proofs of Cuteness 🐶",
  "Synergy-Optimized ✨",
  "Decentralized Belly Rubs 🫳",
  "Machine Learning Fetch Algorithm 🎾",
]

export default function BuzzwordTicker() {
  const text = buzzwords.join("  •  ")

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-brand-purple/20 via-brand-pink/20 to-brand-purple/20 py-1">
      <div className="animate-marquee whitespace-nowrap">
        <span className="text-[11px] text-brand-gold/80 mx-4">{text}</span>
        <span className="text-[11px] text-brand-gold/80 mx-4">{text}</span>
      </div>
    </div>
  )
}
