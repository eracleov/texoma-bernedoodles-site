import Link from 'next/link'
import { PawPrint } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative bg-chocolate-700 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-chocolate-800/90 to-chocolate-600/80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <PawPrint className="h-6 w-6 text-gold-400" />
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wide">
              Wichita Falls, Texas
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Meet Your New{' '}
            <span className="text-gold-400">Best Friend</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-cream-200 leading-relaxed max-w-xl">
            10 beautiful Bernedoodle puppies ready to find their forever families.
            Browse our litter, watch videos, and apply to bring one home.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/puppies"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-white font-bold text-lg rounded-full transition-colors shadow-lg"
            >
              Meet the Puppies
            </Link>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-cream-300 text-cream-100 hover:bg-white/10 font-semibold text-lg rounded-full transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
