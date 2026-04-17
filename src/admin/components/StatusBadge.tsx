import { cn } from '@/lib/cn'
import type { QuizLeadStatus } from '@/admin/lib/admin-api'
import { STATUS_LABELS } from '@/admin/lib/labels'

const styles: Record<QuizLeadStatus, string> = {
  NEW: 'bg-blue-100 text-blue-700',
  CONTACTED: 'bg-amber-100 text-amber-700',
  IN_NEGOTIATION: 'bg-purple-100 text-purple-700',
  WON: 'bg-green-100 text-green-700',
  LOST: 'bg-red-100 text-red-700',
}

export function StatusBadge({ status }: { status: QuizLeadStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide',
        styles[status],
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
