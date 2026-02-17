import Image from 'next/image'
import { CheckCircle } from 'lucide-react'
import type { ParentDog } from '@/types'

interface ParentCardProps {
  parent: ParentDog
  role: 'Mom' | 'Dad'
}

export function ParentCard({ parent, role }: ParentCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
      <div className="relative aspect-square">
        <Image
          src={parent.photo}
          alt={parent.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-chocolate-600">
            {role}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-chocolate-700">{parent.name}</h3>
        <p className="text-sm text-chocolate-400 mb-3">{parent.breed}</p>
        <div className="space-y-1.5">
          {parent.healthTests.map((test) => (
            <div key={test} className="flex items-center gap-2 text-sm text-sage-600">
              <CheckCircle className="h-4 w-4 text-sage-500 flex-shrink-0" />
              {test}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
