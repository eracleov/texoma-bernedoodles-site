'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { puppies } from '@/data/puppies'
import { CheckCircle, Loader2 } from 'lucide-react'

interface ApplicationFormProps {
  preselectedPuppy?: string
}

export function ApplicationForm({ preselectedPuppy }: ApplicationFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const availablePuppies = puppies.filter((p) => p.status === 'available')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      puppy: formData.get('puppy') as string,
      message: formData.get('message') as string,
    }

    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const result = await res.json()
        throw new Error(result.error || 'Something went wrong')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-emerald-800 mb-2">
          Application Submitted!
        </h2>
        <p className="text-emerald-700 max-w-md mx-auto">
          Thank you for your interest! We review applications within 48 hours and
          will contact you by phone or email. We can&apos;t wait to chat with you!
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Full Name"
        name="name"
        required
        placeholder="Your full name"
      />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        placeholder="your@email.com"
      />
      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        required
        placeholder="(940) 555-0123"
      />
      <div>
        <label
          htmlFor="puppy"
          className="block text-sm font-semibold text-chocolate-700 mb-1"
        >
          Which puppy are you interested in?
        </label>
        <select
          id="puppy"
          name="puppy"
          defaultValue={preselectedPuppy || ''}
          required
          className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-chocolate-800 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
        >
          <option value="" disabled>
            Select a puppy...
          </option>
          {availablePuppies.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} — {p.gender === 'male' ? 'Male' : 'Female'}, {p.color}
            </option>
          ))}
          <option value="not-sure">Not sure yet — help me decide!</option>
        </select>
      </div>
      <Textarea
        label="Tell us about your home and family"
        name="message"
        required
        placeholder="Tell us about your living situation, yard, other pets, children, experience with dogs, and why you want a Bernedoodle..."
        minLength={50}
      />

      {error && (
        <p className="text-red-600 text-sm font-medium">{error}</p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Submitting...
          </>
        ) : (
          'Submit Application'
        )}
      </Button>
    </form>
  )
}
