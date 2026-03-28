'use client'
import { useState, useMemo } from 'react'
import { dogs } from '../data/dogs'

const defaultFilters = {
  breed: '',
  group: '',
  headCircMin: 0,
  headCircMax: 70,
  priceMin: 0,
  priceMax: 10000,
  pottyTrained: 'any',
}

export function useFilters() {
  const [filters, setFilters] = useState(defaultFilters)

  const setFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => setFilters(defaultFilters)

  const filteredDogs = useMemo(() => {
    return dogs.filter(dog => {
      if (filters.breed && dog.breed !== filters.breed) return false
      if (filters.group && dog.group !== filters.group) return false
      if (dog.headCircumference < filters.headCircMin) return false
      if (dog.headCircumference > filters.headCircMax) return false
      if (dog.price < filters.priceMin) return false
      if (dog.price > filters.priceMax) return false
      if (filters.pottyTrained === 'yes' && !dog.pottyTrained) return false
      if (filters.pottyTrained === 'no' && dog.pottyTrained) return false
      return true
    })
  }, [filters])

  return { filters, setFilter, resetFilters, filteredDogs }
}
