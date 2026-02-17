import Link from 'next/link'

export function CTASection() {
  return (
    <section className="bg-chocolate-600 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Meet Your New Best Friend?
        </h2>
        <p className="text-cream-200 text-lg mb-8 max-w-xl mx-auto">
          Our puppies are going fast. Submit an application today and take the
          first step toward bringing home a Bernedoodle.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/puppies"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-white font-bold text-lg rounded-full transition-colors"
          >
            View Available Puppies
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-cream-300 text-cream-100 hover:bg-white/10 font-semibold text-lg rounded-full transition-colors"
          >
            Questions? Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
