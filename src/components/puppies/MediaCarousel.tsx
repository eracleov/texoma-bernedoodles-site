'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import Image from 'next/image'
import { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import type { PuppyMedia } from '@/types'

import 'swiper/css'
import 'swiper/css/pagination'

function VideoSlide({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover"
    />
  )
}

interface MediaCarouselProps {
  items: PuppyMedia[]
  size?: 'card' | 'detail'
  alt?: string
}

export function MediaCarousel({ items, size = 'card', alt = 'Puppy' }: MediaCarouselProps) {
  if (items.length === 0) {
    return (
      <div
        className={cn(
          'bg-cream-200 flex items-center justify-center text-chocolate-400',
          size === 'card' ? 'aspect-[4/5]' : 'aspect-[3/4] md:aspect-[4/3]'
        )}
      >
        No photos yet
      </div>
    )
  }

  if (items.length === 1) {
    const item = items[0]
    return (
      <div
        className={cn(
          'relative overflow-hidden',
          size === 'card' ? 'aspect-[4/5]' : 'aspect-[3/4] md:aspect-[4/3]'
        )}
      >
        {item.type === 'photo' ? (
          <Image
            src={item.src}
            alt={alt}
            fill
            className="object-cover"
            sizes={size === 'card' ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw' : '100vw'}
          />
        ) : (
          <VideoSlide src={item.src} />
        )}
      </div>
    )
  }

  return (
    <Swiper
      modules={[Pagination]}
      pagination={{ clickable: true, dynamicBullets: true }}
      spaceBetween={0}
      slidesPerView={1}
      className={cn(
        'w-full',
        size === 'card' ? 'aspect-[4/5]' : 'aspect-[3/4] md:aspect-[4/3]'
      )}
    >
      {items.map((item, index) => (
        <SwiperSlide key={index} className="relative">
          {item.type === 'photo' ? (
            <Image
              src={item.src}
              alt={`${alt} ${index + 1}`}
              fill
              className="object-cover"
              sizes={size === 'card' ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw' : '100vw'}
            />
          ) : (
            <VideoSlide src={item.src} />
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
