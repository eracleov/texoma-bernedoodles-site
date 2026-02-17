'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import type { Video } from '@/types'

interface VideoCardProps {
  video: Video
  onClick: (video: Video) => void
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <button
      onClick={() => onClick(video)}
      className="group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="relative aspect-[9/16] sm:aspect-video">
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-chocolate-100" />
        )}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <div className="p-3 bg-white/90 rounded-full group-hover:scale-110 transition-transform">
            <Play className="h-6 w-6 text-chocolate-700 fill-chocolate-700" />
          </div>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-chocolate-700 text-sm line-clamp-2">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-xs text-chocolate-400 mt-1 line-clamp-2">
            {video.description}
          </p>
        )}
      </div>
    </button>
  )
}
