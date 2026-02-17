'use client'

import { cn } from '@/lib/utils'

interface FilterChipsProps {
  options: { value: string; label: string }[]
  selected: string
  onChange: (value: string) => void
}

export function FilterChips({ options, selected, onChange }: FilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            selected === option.value
              ? 'bg-chocolate-500 text-white'
              : 'bg-cream-100 text-chocolate-500 hover:bg-cream-200'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
