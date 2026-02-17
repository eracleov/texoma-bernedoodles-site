'use client'

import { useState } from 'react'
import { MessageSquare, Link2, Facebook } from 'lucide-react'

interface ShareButtonsProps {
  title: string
  url?: string
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '')
  const shareText = `Check out ${title} from Texoma Bernedoodles!`

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <p className="text-sm font-semibold text-chocolate-600 mb-2">Share</p>
      <div className="flex gap-2">
        <a
          href={`sms:?body=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cream-100 text-chocolate-600 hover:bg-cream-200 text-sm font-medium transition-colors"
        >
          <MessageSquare className="h-4 w-4" />
          Text
        </a>
        <button
          onClick={copyLink}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cream-100 text-chocolate-600 hover:bg-cream-200 text-sm font-medium transition-colors"
        >
          <Link2 className="h-4 w-4" />
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cream-100 text-chocolate-600 hover:bg-cream-200 text-sm font-medium transition-colors"
        >
          <Facebook className="h-4 w-4" />
          Facebook
        </a>
      </div>
    </div>
  )
}
