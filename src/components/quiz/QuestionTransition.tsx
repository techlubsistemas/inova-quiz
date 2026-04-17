import { AnimatePresence, motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

export type SlideDirection = 1 | -1

interface QuestionTransitionProps {
  questionKey: string
  direction: SlideDirection
  children: ReactNode
}

const variants: Variants = {
  enter: (direction: SlideDirection) => ({
    x: direction > 0 ? 64 : -64,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: SlideDirection) => ({
    x: direction > 0 ? -64 : 64,
    opacity: 0,
  }),
}

export function QuestionTransition({
  questionKey,
  direction,
  children,
}: QuestionTransitionProps) {
  return (
    <AnimatePresence mode="wait" custom={direction} initial={false}>
      <motion.div
        key={questionKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
