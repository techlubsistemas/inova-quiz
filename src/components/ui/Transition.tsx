import {
  motion,
  type HTMLMotionProps,
  type TargetAndTransition,
} from 'framer-motion'

type Direction = 'fade' | 'slide-up' | 'slide-right' | 'slide-left'

interface TransitionProps extends HTMLMotionProps<'div'> {
  direction?: Direction
}

type Variant = {
  from: TargetAndTransition
  to: TargetAndTransition
  exit: TargetAndTransition
}

const variants: Record<Direction, Variant> = {
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    exit: { opacity: 0 },
  },
  'slide-up': {
    from: { opacity: 0, y: 16 },
    to: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
  },
  'slide-right': {
    from: { opacity: 0, x: 24 },
    to: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -24 },
  },
  'slide-left': {
    from: { opacity: 0, x: -24 },
    to: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 24 },
  },
}

export function Transition({
  direction = 'slide-right',
  children,
  ...props
}: TransitionProps) {
  const v = variants[direction]
  return (
    <motion.div
      initial={v.from}
      animate={v.to}
      exit={v.exit}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
