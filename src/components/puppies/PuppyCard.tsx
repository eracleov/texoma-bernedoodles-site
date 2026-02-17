import Link from 'next/link'
import { MediaCarousel } from './MediaCarousel'
import { PuppyStatusBadge } from './PuppyStatusBadge'
import { SIZE_LABELS } from '@/lib/constants'
import type { Puppy } from '@/types'

interface PuppyCardProps {
  puppy: Puppy
}

export function PuppyCard({ puppy }: PuppyCardProps) {
  return (
    <Link
      href={`/puppies/${puppy.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative">
        <MediaCarousel items={puppy.media} size="card" alt={puppy.name} />
        <div className="absolute top-3 right-3 z-10">
          <PuppyStatusBadge status={puppy.status} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-chocolate-700 group-hover:text-chocolate-500 transition-colors">
          {puppy.name}
        </h3>
        <p className="text-sm text-chocolate-400 mt-1">
          {puppy.gender === 'male' ? 'Male' : 'Female'} &middot; {puppy.color} &middot; {SIZE_LABELS[puppy.size].split(' (')[0]}
        </p>
      </div>
    </Link>
  )
}
