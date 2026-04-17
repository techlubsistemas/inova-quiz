import { cn } from '@/lib/cn'
import type { Profile, ProfileId } from '@/lib/scoring'

const styles: Record<ProfileId, string> = {
  maduro: 'bg-green-100 text-green-700',
  'em-evolucao': 'bg-amber-100 text-amber-700',
  reativo: 'bg-orange-100 text-orange-700',
  critico: 'bg-red-100 text-red-700',
}

interface ProfileBadgeProps {
  profile: Profile
  className?: string
}

export function ProfileBadge({ profile, className }: ProfileBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        styles[profile.id],
        className,
      )}
    >
      Perfil: {profile.name}
    </span>
  )
}
