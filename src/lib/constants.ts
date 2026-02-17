import type { PuppySize, PuppyStatus, VideoCategory } from '@/types'

export const SIZE_LABELS: Record<PuppySize, string> = {
  tiny: 'Tiny (10–25 lbs)',
  mini: 'Mini (26–45 lbs)',
  medium: 'Medium (46–65 lbs)',
  standard: 'Standard (66+ lbs)',
}

export const STATUS_LABELS: Record<PuppyStatus, string> = {
  available: 'Available',
  application_pending: 'Application Pending',
  placed: 'Placed',
}

export const STATUS_COLORS: Record<PuppyStatus, string> = {
  available: 'bg-emerald-100 text-emerald-800',
  application_pending: 'bg-amber-100 text-amber-800',
  placed: 'bg-gray-100 text-gray-600',
}

export const VIDEO_CATEGORY_LABELS: Record<VideoCategory, string> = {
  puppy: 'Puppy Videos',
  training: 'Training Tips',
  education: 'Breed Education',
  updates: 'Customer Updates',
}

export const HEALTH_ITEMS = [
  'Vet checked',
  'First vaccines',
  'Dewormed',
  'Microchipped',
  '2-year health guarantee',
]

export const WHATS_INCLUDED = [
  'Puppy starter kit',
  'Vet records & health certificate',
  'Food sample & feeding guide',
  'Blanket with mom\'s scent',
  'Lifetime breeder support',
]

export const SITE_CONFIG = {
  name: 'Texoma Bernedoodles',
  tagline: 'Bernedoodle Puppies in Wichita Falls, Texas',
  phone: '(940) 555-0123',
  email: 'hello@texomabernedoodles.com',
  location: 'Wichita Falls, Texas',
  region: 'Serving North Texas & Southern Oklahoma',
  social: {
    facebook: '#',
    instagram: '#',
    tiktok: '#',
    youtube: '#',
  },
}
