import { CheckCircle } from 'lucide-react'
import { HEALTH_ITEMS } from '@/lib/constants'

export function HealthChecklist() {
  return (
    <div>
      <h2 className="text-xl font-bold text-chocolate-700 mb-3">Health</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {HEALTH_ITEMS.map((item) => (
          <div key={item} className="flex items-center gap-2 text-chocolate-600">
            <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
            <span className="text-sm font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
