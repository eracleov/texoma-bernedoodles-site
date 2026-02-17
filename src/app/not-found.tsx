import Link from 'next/link'
import { PawPrint } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <PawPrint className="h-16 w-16 text-cream-300 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-chocolate-800 mb-2">
          Oops! This page wandered off.
        </h1>
        <p className="text-chocolate-400 mb-8 max-w-md mx-auto">
          Looks like this page got distracted by a squirrel. Let&apos;s get you back
          on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/puppies"
            className="px-6 py-2.5 border-2 border-chocolate-300 text-chocolate-600 hover:bg-cream-100 font-semibold rounded-full transition-colors"
          >
            View Puppies
          </Link>
        </div>
      </div>
    </div>
  )
}
