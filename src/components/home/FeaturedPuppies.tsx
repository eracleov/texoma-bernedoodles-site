import Link from 'next/link'
import { PuppyCard } from '@/components/puppies/PuppyCard'
import { getAvailablePuppies } from '@/data/puppies'
import { ArrowRight } from 'lucide-react'

export function FeaturedPuppies() {
  const available = getAvailablePuppies().slice(0, 4)

  if (available.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-chocolate-800">
            Available Puppies
          </h2>
          <p className="mt-1 text-chocolate-400">
            Each one is unique and looking for the perfect family.
          </p>
        </div>
        <Link
          href="/puppies"
          className="hidden sm:flex items-center gap-1 text-gold-600 hover:text-gold-700 font-semibold transition-colors"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {available.map((puppy) => (
          <PuppyCard key={puppy.slug} puppy={puppy} />
        ))}
      </div>

      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/puppies"
          className="inline-flex items-center gap-1 text-gold-600 hover:text-gold-700 font-semibold"
        >
          View All Puppies
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
