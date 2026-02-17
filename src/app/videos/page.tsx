'use client'

import { useState } from 'react'
import { videos } from '@/data/videos'
import { VideoCard } from '@/components/videos/VideoCard'
import { VideoEmbed } from '@/components/videos/VideoEmbed'
import { FilterChips } from '@/components/ui/FilterChips'
import { VIDEO_CATEGORY_LABELS } from '@/lib/constants'
import { X, Film } from 'lucide-react'
import type { Video, VideoCategory } from '@/types'

const categoryOptions = [
  { value: 'all', label: 'All' },
  ...Object.entries(VIDEO_CATEGORY_LABELS).map(([value, label]) => ({
    value,
    label,
  })),
]

export default function VideosPage() {
  const [category, setCategory] = useState('all')
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)

  const filtered =
    category === 'all'
      ? videos
      : videos.filter((v) => v.category === (category as VideoCategory))

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-chocolate-800">
          Videos
        </h1>
        <p className="mt-2 text-lg text-chocolate-400">
          Watch our puppies, learn about Bernedoodles, and get training tips.
        </p>
      </div>

      {videos.length > 0 && (
        <div className="mb-6">
          <FilterChips
            options={categoryOptions}
            selected={category}
            onChange={setCategory}
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <Film className="h-12 w-12 text-cream-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-chocolate-600 mb-2">
            Videos Coming Soon!
          </h2>
          <p className="text-chocolate-400 max-w-md mx-auto">
            We are working on putting together puppy videos, training tips, and
            breed education content. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((video) => (
            <VideoCard
              key={video.slug}
              video={video}
              onClick={setActiveVideo}
            />
          ))}
        </div>
      )}

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-3xl">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white font-bold text-lg truncate pr-4">
                {activeVideo.title}
              </h3>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 text-white hover:text-cream-200"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <VideoEmbed url={activeVideo.url} title={activeVideo.title} />
          </div>
        </div>
      )}
    </div>
  )
}
