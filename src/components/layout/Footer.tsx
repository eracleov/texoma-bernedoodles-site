import Link from 'next/link'
import { PawPrint, Phone, Mail, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="bg-chocolate-800 text-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="h-6 w-6 text-gold-400" />
              <span className="text-xl font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              Beautiful Bernedoodle puppies raised with love in Wichita Falls,
              Texas. {SITE_CONFIG.region}.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/puppies" className="hover:text-gold-400 transition-colors">
                  Available Puppies
                </Link>
              </li>
              <li>
                <Link href="/parents" className="hover:text-gold-400 transition-colors">
                  Meet the Parents
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-gold-400 transition-colors">
                  Videos
                </Link>
              </li>
              <li>
                <Link href="/about-bernedoodles" className="hover:text-gold-400 transition-colors">
                  About Bernedoodles
                </Link>
              </li>
              <li>
                <Link href="/apply" className="hover:text-gold-400 transition-colors">
                  Apply for a Puppy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {SITE_CONFIG.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-chocolate-700 text-center text-sm text-cream-400">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
