import type { Metadata } from 'next'
import { Phone, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Texoma Bernedoodles in Wichita Falls, Texas. Call, email, or send us a message.',
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          Contact Us
        </h1>
        <p className="mt-2 text-lg text-chocolate-400">
          Have questions? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-chocolate-700 mb-6">
            Send Us a Message
          </h2>
          <ContactForm />
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-chocolate-700 mb-4">
              Get in Touch
            </h2>
            <div className="space-y-4">
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-sage-50 text-sage-700 hover:bg-sage-100 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <div>
                  <p className="font-semibold">{SITE_CONFIG.phone}</p>
                  <p className="text-sm text-sage-600">Call or text anytime</p>
                </div>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-gold-50 text-gold-700 hover:bg-gold-100 transition-colors"
              >
                <Mail className="h-5 w-5" />
                <div>
                  <p className="font-semibold">{SITE_CONFIG.email}</p>
                  <p className="text-sm text-gold-600">We reply within 24 hours</p>
                </div>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-cream-100 text-chocolate-600">
                <MapPin className="h-5 w-5" />
                <div>
                  <p className="font-semibold">{SITE_CONFIG.location}</p>
                  <p className="text-sm text-chocolate-400">{SITE_CONFIG.region}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-chocolate-500 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-2">Ready to Apply?</h3>
            <p className="text-cream-200 text-sm mb-4">
              Skip the message and go straight to our puppy application.
            </p>
            <a
              href="/apply"
              className="inline-block px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full transition-colors"
            >
              Apply for a Puppy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
