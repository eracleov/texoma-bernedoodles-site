import { Gift } from 'lucide-react'
import { WHATS_INCLUDED } from '@/lib/constants'

export function WhatsIncluded() {
  return (
    <div>
      <h2 className="text-xl font-bold text-chocolate-700 mb-3">What&apos;s Included</h2>
      <ul className="space-y-2">
        {WHATS_INCLUDED.map((item) => (
          <li key={item} className="flex items-center gap-2 text-chocolate-600">
            <Gift className="h-4 w-4 text-gold-500 flex-shrink-0" />
            <span className="text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
