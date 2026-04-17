import { motion } from 'framer-motion'
import { MAX_SCORE, type Profile } from '@/lib/scoring'
import { ProfileBadge } from './ProfileBadge'

interface ScoreCardProps {
  profile: Profile
  score: number
}

export function ScoreCard({ profile, score }: ScoreCardProps) {
  const pct = Math.min(100, Math.round((score / MAX_SCORE) * 100))

  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center">
      <ProfileBadge profile={profile} />

      <div className="mt-4 flex items-baseline justify-center gap-1 tabular-nums">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="text-5xl font-bold text-foreground"
        >
          {score}
        </motion.span>
        <span className="text-lg text-muted-foreground">/ {MAX_SCORE}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        pontos de oportunidade identificados
      </p>

      <div
        className="mx-auto mt-5 h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted"
        role="presentation"
      >
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <p className="mt-5 text-sm leading-relaxed text-foreground">
        {profile.description}
      </p>
    </div>
  )
}
