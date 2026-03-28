'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import Header from '../components/layout/Header'
import BottomNav from '../components/layout/BottomNav'
import AdBanner from '../components/layout/AdBanner'
import SwipeView from '../components/swipe/SwipeView'
import FilterPanel from '../components/filters/FilterPanel'
import ChatView from '../components/chat/ChatView'
import { useFilters } from '../hooks/useFilters'

const DogViewer = dynamic(
  () => import('../components/viewer3d/DogViewer'),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-3 animate-float">🎮</div>
          <div className="text-sm text-gray-400 animate-pulse">
            Loading Quantum 3D Engine...
          </div>
        </div>
      </div>
    ),
  }
)

export default function Home() {
  const [currentTab, setCurrentTab] = useState('swipe')
  const { filters, setFilter, resetFilters, filteredDogs } = useFilters()

  return (
    <div className="app-container h-screen flex flex-col bg-brand-dark">
      <Header />

      <main className="flex-1 flex flex-col overflow-hidden">
        {currentTab === 'swipe' && (
          <SwipeView dogs={filteredDogs} />
        )}
        {currentTab === 'viewer3d' && (
          <DogViewer />
        )}
        {currentTab === 'chat' && (
          <ChatView />
        )}
        {currentTab === 'filters' && (
          <FilterPanel
            filters={filters}
            setFilter={setFilter}
            resetFilters={resetFilters}
            matchCount={filteredDogs.length}
          />
        )}
      </main>

      <AdBanner />
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  )
}
