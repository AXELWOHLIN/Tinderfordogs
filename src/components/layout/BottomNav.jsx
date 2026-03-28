'use client'

const tabs = [
  { id: 'swipe', icon: '❤️', label: 'Swipe' },
  { id: 'viewer3d', icon: '🎮', label: '3D View' },
  { id: 'chat', icon: '🤖', label: 'PawGPT' },
  { id: 'filters', icon: '🔍', label: 'Filters' },
]

export default function BottomNav({ currentTab, onTabChange }) {
  return (
    <nav className="bg-brand-dark/95 backdrop-blur-md border-t border-brand-purple/20">
      <div className="flex justify-around py-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${
              currentTab === tab.id
                ? 'bg-brand-purple/20 scale-105'
                : 'opacity-60 hover:opacity-100'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
