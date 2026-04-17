import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Level = 1 | 2 | 3

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: Level
}

const styles: Record<Level, string> = {
  1: 'text-3xl sm:text-4xl font-semibold tracking-tight text-foreground',
  2: 'text-xl sm:text-2xl font-semibold text-foreground',
  3: 'text-base sm:text-lg font-semibold text-foreground',
}

export function Heading({ level = 1, className, children, ...props }: HeadingProps) {
  const Tag = `h${level}` as const
  return (
    <Tag className={cn(styles[level], className)} {...props}>
      {children}
    </Tag>
  )
}
