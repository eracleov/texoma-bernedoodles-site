'use client'

interface VideoEmbedProps {
  url: string
  title: string
}

function getEmbedUrl(url: string): string | null {
  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )
  if (ytMatch) {
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`
  }

  return null
}

export function VideoEmbed({ url, title }: VideoEmbedProps) {
  const embedUrl = getEmbedUrl(url)

  if (embedUrl) {
    return (
      <div className="aspect-video rounded-xl overflow-hidden bg-black">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
          loading="lazy"
        />
      </div>
    )
  }

  // Direct video file
  if (url.match(/\.(mp4|webm|mov)$/i)) {
    return (
      <div className="aspect-video rounded-xl overflow-hidden bg-black">
        <video src={url} controls playsInline className="w-full h-full" />
      </div>
    )
  }

  // Fallback — link to external URL
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block text-center py-8 text-gold-600 hover:text-gold-700 font-medium"
    >
      Watch on external site →
    </a>
  )
}
