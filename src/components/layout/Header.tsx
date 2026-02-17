'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, PawPrint } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MobileNav } from './MobileNav'

const navLinks = [
  { href: '/puppies', label: 'Puppies' },
  { href: '/parents', label: 'Parents' },
  { href: '/videos', label: 'Videos' },
  { href: '/about-bernedoodles', label: 'About Bernedoodles' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-cream-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-chocolate-500" />
            <span className="text-xl font-bold text-chocolate-700">
              Texoma Bernedoodles
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'text-chocolate-700 bg-cream-100'
                    : 'text-chocolate-500 hover:text-chocolate-700 hover:bg-cream-50'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/apply"
              className="ml-2 px-5 py-2 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full text-sm transition-colors"
            >
              Apply Now
            </Link>
          </nav>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-chocolate-500 hover:text-chocolate-700"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        pathname={pathname}
      />
    </header>
  )
}
