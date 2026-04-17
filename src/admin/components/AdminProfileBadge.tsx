import { cn } from '@/lib/cn'
import type { QuizProfile } from '@/admin/lib/admin-api'
import { PROFILE_LABELS } from '@/admin/lib/labels'

const styles: Record<QuizProfile, string> = {
  MADURO: 'bg-green-100 text-green-700',
  EM_EVOLUCAO: 'bg-amber-100 text-amber-700',
  REATIVO: 'bg-orange-100 text-orange-700',
  CRITICO: 'bg-red-100 text-red-700',
}

export function AdminProfileBadge({ profile }: { profile: QuizProfile }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide',
        styles[profile],
      )}
    >
      {PROFILE_LABELS[profile]}
    </span>
  )
}
