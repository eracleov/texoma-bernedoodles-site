'use client'

import { useState, useMemo } from 'react'
import { PuppyCard } from './PuppyCard'
import { PuppyFilters } from './PuppyFilters'
import type { Puppy } from '@/types'

interface PuppyGridProps {
  puppies: Puppy[]
}

export function PuppyGrid({ puppies }: PuppyGridProps) {
  const [gender, setGender] = useState('all')
  const [color, setColor] = useState('all')

  const uniqueColors = useMemo(
    () => [...new Set(puppies.map((p) => p.color))].sort(),
    [puppies]
  )

  const filtered = useMemo(() => {
    return puppies.filter((p) => {
      if (gender !== 'all' && p.gender !== gender) return false
      if (color !== 'all' && p.color !== color) return false
      return true
    })
  }, [puppies, gender, color])

  return (
    <div>
      <div className="mb-6">
        <PuppyFilters
          gender={gender}
          onGenderChange={setGender}
          color={color}
          onColorChange={setColor}
          colors={uniqueColors}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-chocolate-400 text-lg">No puppies match your filters.</p>
          <button
            onClick={() => { setGender('all'); setColor('all') }}
            className="mt-2 text-gold-600 hover:text-gold-700 font-medium"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((puppy) => (
            <PuppyCard key={puppy.slug} puppy={puppy} />
          ))}
        </div>
      )}
    </div>
  )
}
