import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Ruler, Palette, Scissors, Weight, Home } from 'lucide-react'
import { puppies, getPuppyBySlug } from '@/data/puppies'
import { parents } from '@/data/parents'
import { MediaCarousel } from '@/components/puppies/MediaCarousel'
import { PuppyStatusBadge } from '@/components/puppies/PuppyStatusBadge'
import { ParentCard } from '@/components/puppies/ParentCard'
import { HealthChecklist } from '@/components/puppies/HealthChecklist'
import { WhatsIncluded } from '@/components/puppies/WhatsIncluded'
import { ShareButtons } from '@/components/ui/ShareButtons'
import { SIZE_LABELS } from '@/lib/constants'
import { formatDate, calculateAge } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return puppies.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const puppy = getPuppyBySlug(slug)
  if (!puppy) return { title: 'Puppy Not Found' }

  const primaryPhoto = puppy.media.find((m) => m.type === 'photo')

  return {
    title: `${puppy.name} — ${puppy.color} ${SIZE_LABELS[puppy.size].split(' (')[0]} Bernedoodle`,
    description: puppy.description,
    openGraph: {
      images: primaryPhoto ? [primaryPhoto.src] : [],
    },
  }
}

export default async function PuppyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const puppy = getPuppyBySlug(slug)

  if (!puppy) {
    notFound()
  }

  const infoItems = [
    { icon: Ruler, label: 'Size', value: SIZE_LABELS[puppy.size] },
    { icon: Palette, label: 'Color', value: puppy.color },
    { icon: Scissors, label: 'Coat', value: puppy.coatType },
    { icon: Calendar, label: 'Born', value: `${formatDate(puppy.dob)} (${calculateAge(puppy.dob)})` },
    { icon: Weight, label: 'Expected Weight', value: puppy.weightRange },
    { icon: Home, label: 'Ready to Go Home', value: formatDate(puppy.readyDate) },
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        href="/puppies"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-chocolate-400 hover:text-chocolate-600 mb-4 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Available Puppies
      </Link>

      <div className="rounded-2xl overflow-hidden shadow-sm mb-6">
        <MediaCarousel items={puppy.media} size="detail" alt={puppy.name} />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          {puppy.name}
        </h1>
        <PuppyStatusBadge status={puppy.status} />
      </div>

      <p className="text-sm text-chocolate-400 mb-6">
        {puppy.gender === 'male' ? 'Male' : 'Female'} Bernedoodle
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {infoItems.map((item) => (
          <div key={item.label} className="bg-cream-50 rounded-xl p-3 border border-cream-200">
            <div className="flex items-center gap-2 mb-1">
              <item.icon className="h-4 w-4 text-gold-500" />
              <span className="text-xs font-semibold text-chocolate-400 uppercase tracking-wide">
                {item.label}
              </span>
            </div>
            <p className="text-sm font-medium text-chocolate-700">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-chocolate-700 mb-2">About {puppy.name}</h2>
        <p className="text-chocolate-600 leading-relaxed">{puppy.description}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-chocolate-700 mb-4">Meet the Parents</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ParentCard parent={parents.mom} role="Mom" />
          <ParentCard parent={parents.dad} role="Dad" />
        </div>
      </div>

      <div className="mb-8">
        <HealthChecklist />
      </div>

      <div className="mb-8">
        <WhatsIncluded />
      </div>

      <div className="mb-8">
        <ShareButtons title={puppy.name} />
      </div>

      {puppy.status === 'available' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-cream-200 p-4 sm:static sm:bg-transparent sm:border-0 sm:p-0 z-40">
          <Link
            href={`/apply?puppy=${puppy.slug}`}
            className="block w-full text-center px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-white font-bold text-lg rounded-full transition-colors shadow-lg sm:shadow-none"
          >
            Apply for {puppy.name}
          </Link>
        </div>
      )}

      {puppy.status === 'available' && <div className="h-20 sm:hidden" />}
    </div>
  )
}
