export type PuppySize = 'tiny' | 'mini' | 'medium' | 'standard'
export type PuppyStatus = 'available' | 'application_pending' | 'placed'
export type MediaType = 'photo' | 'video'
export type VideoCategory = 'puppy' | 'training' | 'education' | 'updates'

export interface PuppyMedia {
  type: MediaType
  src: string
}

export interface Puppy {
  slug: string
  name: string
  gender: 'male' | 'female'
  color: string
  coatType: string
  size: PuppySize
  dob: string
  readyDate: string
  weightRange: string
  status: PuppyStatus
  description: string
  media: PuppyMedia[]
}

export interface ParentDog {
  name: string
  breed: string
  description: string
  photo: string
  healthTests: string[]
}

export interface Parents {
  mom: ParentDog
  dad: ParentDog
}

export interface Video {
  slug: string
  title: string
  description: string
  url: string
  category: VideoCategory
  thumbnail: string
}

export interface Testimonial {
  name: string
  content: string
  rating: number
  photo?: string
  dogName: string
}
