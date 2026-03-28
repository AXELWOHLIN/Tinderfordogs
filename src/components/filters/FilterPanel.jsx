'use client'
import { breeds, groups } from '../../data/dogs'

export default function FilterPanel({ filters, setFilter, resetFilters, matchCount }) {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black">Filters</h2>
            <p className="text-xs text-gray-400">
              {matchCount} dogs match your criteria
            </p>
          </div>
          <button
            onClick={resetFilters}
            className="text-xs text-brand-pink hover:text-brand-pink/80 font-semibold"
          >
            Reset All
          </button>
        </div>

        {/* Breed / Race */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            🐕 Breed / Race
          </label>
          <select
            value={filters.breed}
            onChange={(e) => setFilter('breed', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-purple appearance-none"
          >
            <option value="">All Breeds</option>
            {breeds.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Family / Group */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            👨‍👩‍👧‍👦 Family / Group
          </label>
          <div className="flex flex-wrap gap-2">
            {['', ...groups].map(g => (
              <button
                key={g}
                onClick={() => setFilter('group', g)}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${
                  filters.group === g
                    ? 'bg-brand-purple text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {g || 'All'}
              </button>
            ))}
          </div>
        </div>

        {/* Head Circumference */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            🧠 Head Circumference
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 w-12">{filters.headCircMin}cm</span>
            <input
              type="range"
              min="0"
              max="70"
              value={filters.headCircMin}
              onChange={(e) => setFilter('headCircMin', Number(e.target.value))}
              className="flex-1"
            />
            <input
              type="range"
              min="0"
              max="70"
              value={filters.headCircMax}
              onChange={(e) => setFilter('headCircMax', Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-xs text-gray-500 w-12 text-right">{filters.headCircMax}cm</span>
          </div>
          <div className="text-[10px] text-gray-600 mt-1 text-center">
            Range: {filters.headCircMin}cm — {filters.headCircMax}cm
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            💰 Price Range
          </label>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 w-16">${filters.priceMin.toLocaleString()}</span>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={filters.priceMin}
              onChange={(e) => setFilter('priceMin', Number(e.target.value))}
              className="flex-1"
            />
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={filters.priceMax}
              onChange={(e) => setFilter('priceMax', Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-xs text-gray-500 w-16 text-right">${filters.priceMax.toLocaleString()}</span>
          </div>
          <div className="text-[10px] text-gray-600 mt-1 text-center">
            Range: ${filters.priceMin.toLocaleString()} — ${filters.priceMax.toLocaleString()}
          </div>
        </div>

        {/* Potty Trained */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            🚽 Potty Trained
          </label>
          <div className="flex gap-2">
            {[
              { value: 'any', label: 'Any' },
              { value: 'yes', label: '✅ Yes' },
              { value: 'no', label: '⚠️ No' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setFilter('pottyTrained', opt.value)}
                className={`flex-1 text-xs px-3 py-2.5 rounded-xl font-semibold transition-all ${
                  filters.pottyTrained === opt.value
                    ? 'bg-brand-purple text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active filters summary */}
        <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="text-xs font-semibold text-gray-300 mb-2">Active Filters</div>
          <div className="flex flex-wrap gap-1.5">
            {filters.breed && (
              <span className="text-[10px] bg-brand-purple/30 text-brand-purple px-2 py-1 rounded-full">
                {filters.breed} ✕
              </span>
            )}
            {filters.group && (
              <span className="text-[10px] bg-brand-pink/30 text-brand-pink px-2 py-1 rounded-full">
                {filters.group} ✕
              </span>
            )}
            {(filters.headCircMin > 0 || filters.headCircMax < 70) && (
              <span className="text-[10px] bg-brand-gold/30 text-brand-gold px-2 py-1 rounded-full">
                Head: {filters.headCircMin}-{filters.headCircMax}cm ✕
              </span>
            )}
            {(filters.priceMin > 0 || filters.priceMax < 10000) && (
              <span className="text-[10px] bg-green-500/30 text-green-400 px-2 py-1 rounded-full">
                ${filters.priceMin}-${filters.priceMax} ✕
              </span>
            )}
            {filters.pottyTrained !== 'any' && (
              <span className="text-[10px] bg-blue-500/30 text-blue-400 px-2 py-1 rounded-full">
                Potty: {filters.pottyTrained} ✕
              </span>
            )}
            {!filters.breed && !filters.group && filters.headCircMin === 0 && filters.headCircMax === 70 && filters.priceMin === 0 && filters.priceMax === 10000 && filters.pottyTrained === 'any' && (
              <span className="text-[10px] text-gray-500">No filters applied</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
