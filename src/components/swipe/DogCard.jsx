'use client'

export default function DogCard({ dog, style, direction, handlers, isTop }) {
  return (
    <div
      className="absolute inset-0 select-none"
      style={style}
      {...(isTop ? handlers : {})}
    >
      <div className="relative w-full h-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-brand-purple/20">
        {/* Stamp overlays */}
        {isTop && direction === 'right' && (
          <div className="stamp-like" style={{ opacity: Math.min(1, Math.abs(style?.transform ? 0.8 : 0)) }}>
            LIKE
          </div>
        )}
        {isTop && direction === 'left' && (
          <div className="stamp-nope" style={{ opacity: Math.min(1, Math.abs(style?.transform ? 0.8 : 0)) }}>
            NOPE
          </div>
        )}

        {/* Dog image area */}
        <div className="h-[55%] relative bg-gradient-to-br from-brand-purple/30 to-brand-pink/30">
          <img
            src={dog.image}
            alt={dog.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
          {/* Fallback gradient with emoji */}
          <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-30 pointer-events-none">
            🐕
          </div>
          {/* Price tag */}
          <div className="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold">
            ${dog.price.toLocaleString()}
          </div>
          {/* Potty trained badge */}
          {dog.pottyTrained && (
            <div className="absolute top-3 left-3 bg-blue-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold">
              ✅ Potty Trained
            </div>
          )}
          {!dog.pottyTrained && (
            <div className="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold">
              ⚠️ NOT Potty Trained
            </div>
          )}
        </div>

        {/* Dog info */}
        <div className="h-[45%] p-4 flex flex-col">
          <div className="flex items-baseline gap-2 mb-1">
            <h2 className="text-xl font-black">{dog.name}</h2>
            <span className="text-sm text-gray-400">{dog.age}y</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            <span className="text-[10px] bg-brand-purple/30 text-brand-purple px-2 py-0.5 rounded-full font-semibold">
              {dog.breed}
            </span>
            <span className="text-[10px] bg-brand-pink/30 text-brand-pink px-2 py-0.5 rounded-full font-semibold">
              {dog.group}
            </span>
            <span className="text-[10px] bg-brand-gold/30 text-brand-gold px-2 py-0.5 rounded-full font-semibold">
              🧠 {dog.headCircumference}cm head
            </span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed mb-2 flex-1 overflow-hidden">
            {dog.bio}
          </p>
          <div className="flex flex-wrap gap-1">
            {dog.traits.map((trait, i) => (
              <span
                key={i}
                className="text-[9px] bg-white/5 text-gray-400 px-1.5 py-0.5 rounded border border-white/10"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
