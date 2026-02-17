import type { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Shield, Users, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Texoma Bernedoodles — a family breeder in Wichita Falls, Texas dedicated to raising healthy, happy Bernedoodle puppies.',
}

const values = [
  {
    icon: Heart,
    title: 'Raised with Love',
    description:
      'Our puppies are raised in our home, not a kennel. They are socialized with children, other pets, and everyday household sounds from day one.',
  },
  {
    icon: Shield,
    title: 'Health First',
    description:
      'Both parent dogs are fully health-tested including hips, elbows, heart, eyes, and a complete genetic panel. Your puppy comes with a 2-year health guarantee.',
  },
  {
    icon: Users,
    title: 'Lifetime Support',
    description:
      'When you get a puppy from us, you become part of our family. We are here for questions, advice, and support for the entire life of your dog.',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          About Us
        </h1>
        <p className="mt-2 text-lg text-chocolate-400 max-w-2xl mx-auto">
          Family breeders in Wichita Falls, Texas, dedicated to producing healthy,
          happy Bernedoodle puppies.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-4">Our Story</h2>
        <div className="space-y-4 text-chocolate-600 leading-relaxed">
          <p>
            Welcome to Texoma Bernedoodles! We are a small family breeding program
            based in Wichita Falls, Texas, right in the heart of Texoma. Our passion
            for Bernedoodles started when we fell in love with the breed&apos;s
            incredible combination of intelligence, gentleness, and those irresistible
            teddy bear looks.
          </p>
          <p>
            We believe that every puppy deserves the best possible start in life.
            That is why our dogs are raised in our home as part of our family — not
            in a kennel. From the moment they are born, our puppies are handled daily,
            exposed to household sounds, socialized with children and other animals,
            and given all the love and attention they need to grow into confident,
            well-adjusted companions.
          </p>
          <p>
            Quality matters to us. Both of our parent dogs have undergone comprehensive
            health testing and have been carefully selected for their temperament,
            health, and beauty. We stand behind every puppy with a health guarantee
            and lifetime breeder support.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-chocolate-700 mb-6">What We Stand For</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-cream-50 border border-cream-200 rounded-xl p-5 text-center"
            >
              <div className="inline-flex p-3 bg-gold-100 rounded-full mb-3">
                <value.icon className="h-6 w-6 text-gold-600" />
              </div>
              <h3 className="font-bold text-chocolate-700 mb-2">{value.title}</h3>
              <p className="text-sm text-chocolate-500">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-chocolate-500 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-2">Let&apos;s Chat!</h2>
        <p className="text-cream-200 mb-6 max-w-md mx-auto">
          We love talking about our dogs. Feel free to reach out with any questions
          or to learn more about our available puppies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-chocolate-700 font-bold rounded-full hover:bg-cream-100 transition-colors"
          >
            <Phone className="h-5 w-5" />
            {SITE_CONFIG.phone}
          </a>
          <Link
            href="/apply"
            className="inline-flex items-center justify-center px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold rounded-full transition-colors"
          >
            Apply for a Puppy
          </Link>
        </div>
      </section>
    </div>
  )
}
