import type { KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

type Letter = 'a' | 'b' | 'c' | 'd' | 'e'

interface OptionCardProps {
  letter: Letter
  label: string
  selected: boolean
  onSelect: () => void
  disabled?: boolean
}

const NAV_KEYS = new Set([
  'ArrowDown',
  'ArrowRight',
  'ArrowUp',
  'ArrowLeft',
])

export function OptionCard({
  letter,
  label,
  selected,
  onSelect,
  disabled,
}: OptionCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!NAV_KEYS.has(event.key)) return
    const target = event.currentTarget
    const isForward = event.key === 'ArrowDown' || event.key === 'ArrowRight'
    const sibling = isForward
      ? (target.nextElementSibling as HTMLElement | null)
      : (target.previousElementSibling as HTMLElement | null)
    if (sibling instanceof HTMLButtonElement) {
      event.preventDefault()
      sibling.focus()
    }
  }

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={cn(
        'flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left',
        'transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'min-h-16',
        selected
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-primary/40',
        disabled && 'cursor-not-allowed opacity-50',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold uppercase',
          selected
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground',
        )}
      >
        {selected ? <Check size={18} strokeWidth={3} /> : letter}
      </span>
      <span className="flex-1 text-[15px] leading-snug text-foreground">
        {label}
      </span>
    </motion.button>
  )
}
