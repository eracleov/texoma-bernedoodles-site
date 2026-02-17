'use client'

import { FilterChips } from '@/components/ui/FilterChips'

interface PuppyFiltersProps {
  gender: string
  onGenderChange: (value: string) => void
  color: string
  onColorChange: (value: string) => void
  colors: string[]
}

const genderOptions = [
  { value: 'all', label: 'All' },
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
]

export function PuppyFilters({
  gender,
  onGenderChange,
  color,
  onColorChange,
  colors,
}: PuppyFiltersProps) {
  const colorOptions = [
    { value: 'all', label: 'All Colors' },
    ...colors.map((c) => ({ value: c, label: c })),
  ]

  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-chocolate-600 mb-2">Gender</p>
        <FilterChips options={genderOptions} selected={gender} onChange={onGenderChange} />
      </div>
      {colors.length > 1 && (
        <div>
          <p className="text-sm font-semibold text-chocolate-600 mb-2">Color</p>
          <FilterChips options={colorOptions} selected={color} onChange={onColorChange} />
        </div>
      )}
    </div>
  )
}
