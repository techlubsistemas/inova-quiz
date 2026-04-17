import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Container, ProgressBar, Transition } from '@/components/ui'
import { useQuizStore } from '@/store/quiz-store'
import { TOTAL_QUESTIONS } from '@/data/questions'

export function QuizLayout() {
  const location = useLocation()
  const currentIndex = useQuizStore((s) => s.currentQuestionIndex)

  const showProgress = location.pathname === '/diagnostico'
  const progressValue = Math.min(currentIndex + 1, TOTAL_QUESTIONS)

  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <header
        className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <Container className="flex h-14 items-center justify-between py-0">
          <Link to="/" className="flex items-center" aria-label="Ir para o início">
            <img src="/logos/logo.png" alt="TechLub" className="h-7 w-auto" />
          </Link>
          {showProgress && (
            <div className="ml-6 w-32 sm:w-48">
              <ProgressBar value={progressValue} total={TOTAL_QUESTIONS} />
            </div>
          )}
        </Container>
      </header>

      <main className="flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          <Transition
            key={location.pathname}
            direction="fade"
            className="flex flex-1 flex-col"
          >
            <Outlet />
          </Transition>
        </AnimatePresence>
      </main>
    </div>
  )
}
