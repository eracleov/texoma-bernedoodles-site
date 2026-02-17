'use client'

import Link from 'next/link'
import { X, Phone, PawPrint } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE_CONFIG } from '@/lib/constants'
import { motion, AnimatePresence } from 'framer-motion'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  links: { href: string; label: string }[]
  pathname: string
}

export function MobileNav({ open, onClose, links, pathname }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-xl"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-cream-200">
                <div className="flex items-center gap-2">
                  <PawPrint className="h-6 w-6 text-chocolate-500" />
                  <span className="font-bold text-chocolate-700">Menu</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-chocolate-500 hover:text-chocolate-700"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-6 space-y-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'block px-4 py-3 rounded-xl text-lg font-medium transition-colors',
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
                  onClick={onClose}
                  className="block mt-4 px-4 py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold text-lg text-center rounded-full transition-colors"
                >
                  Apply Now
                </Link>
              </nav>

              <div className="p-4 border-t border-cream-200 space-y-3">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-3 px-4 py-3 bg-sage-50 rounded-xl text-sage-700 font-medium hover:bg-sage-100 transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  {SITE_CONFIG.phone}
                </a>
                <p className="text-center text-sm text-chocolate-400">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
