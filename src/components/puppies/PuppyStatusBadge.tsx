import { Badge } from '@/components/ui/Badge'
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/constants'
import type { PuppyStatus } from '@/types'

interface PuppyStatusBadgeProps {
  status: PuppyStatus
}

export function PuppyStatusBadge({ status }: PuppyStatusBadgeProps) {
  return (
    <Badge className={STATUS_COLORS[status]}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
