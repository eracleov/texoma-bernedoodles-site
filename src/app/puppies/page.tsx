import type { Metadata } from 'next'
import { puppies } from '@/data/puppies'
import { PuppyGrid } from '@/components/puppies/PuppyGrid'

export const metadata: Metadata = {
  title: 'Available Bernedoodle Puppies',
  description:
    'Browse our available Bernedoodle puppies in Wichita Falls, Texas. Filter by gender and color to find your perfect match.',
}

export default function PuppiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          Available Puppies
        </h1>
        <p className="mt-2 text-lg text-chocolate-400">
          Meet our beautiful litter of 10 Bernedoodle puppies. Each one is unique
          and ready to find their forever family.
        </p>
      </div>
      <PuppyGrid puppies={puppies} />
    </div>
  )
}
