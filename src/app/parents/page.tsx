import type { Metadata } from 'next'
import Image from 'next/image'
import { CheckCircle } from 'lucide-react'
import { parents } from '@/data/parents'

export const metadata: Metadata = {
  title: 'Meet the Parents',
  description:
    'Meet Rosie and Atlas, the proud parents of our Bernedoodle litter. Both parents are health-tested and have wonderful temperaments.',
}

function ParentSection({
  parent,
  role,
}: {
  parent: typeof parents.mom
  role: 'Mom' | 'Dad'
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
      <div className="relative aspect-[4/3]">
        <Image
          src={parent.photo}
          alt={parent.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute top-4 left-4">
          <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-bold text-chocolate-600">
            {role}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-chocolate-700">{parent.name}</h2>
        <p className="text-chocolate-400 font-medium mb-4">{parent.breed}</p>
        <p className="text-chocolate-600 leading-relaxed mb-6">
          {parent.description}
        </p>
        <div>
          <h3 className="text-sm font-bold text-chocolate-600 uppercase tracking-wide mb-3">
            Health Clearances
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {parent.healthTests.map((test) => (
              <div
                key={test}
                className="flex items-center gap-2 text-sm text-sage-700"
              >
                <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                {test}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ParentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          Meet the Parents
        </h1>
        <p className="mt-2 text-lg text-chocolate-400 max-w-2xl mx-auto">
          Our puppies come from health-tested, loving parents with wonderful
          temperaments. Get to know Rosie and Atlas.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ParentSection parent={parents.mom} role="Mom" />
        <ParentSection parent={parents.dad} role="Dad" />
      </div>
    </div>
  )
}
