import type { Metadata } from 'next'
import { ApplicationForm } from '@/components/forms/ApplicationForm'
import { PawPrint } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Apply for a Puppy',
  description:
    'Apply to bring home a Bernedoodle puppy from Texoma Bernedoodles in Wichita Falls, Texas.',
}

interface PageProps {
  searchParams: Promise<{ puppy?: string }>
}

export default async function ApplyPage({ searchParams }: PageProps) {
  const { puppy } = await searchParams

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-gold-100 rounded-full">
            <PawPrint className="h-8 w-8 text-gold-600" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          Apply for a Puppy
        </h1>
        <p className="mt-2 text-chocolate-400 max-w-lg mx-auto">
          We review every application carefully to make sure each puppy goes to the
          perfect home. Fill out the form below and we&apos;ll be in touch within 48
          hours.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
        <ApplicationForm preselectedPuppy={puppy} />
      </div>
    </div>
  )
}
