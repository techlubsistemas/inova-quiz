import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container } from '@/components/ui'
import {
  QuestionCard,
  QuestionNav,
  QuestionTransition,
} from '@/components/quiz'
import { questions, TOTAL_QUESTIONS } from '@/data/questions'
import { useQuizStore } from '@/store/quiz-store'
import type { OptionId } from '@/types/quiz'
import { analyticsEvents, track } from '@/lib/analytics'

export default function QuizShell() {
  const navigate = useNavigate()

  const currentIndex = useQuizStore((s) => s.currentQuestionIndex)
  const direction = useQuizStore((s) => s.direction)
  const selected = useQuizStore(
    (s) => s.answers[questions[s.currentQuestionIndex]?.id],
  )
  const setAnswer = useQuizStore((s) => s.setAnswer)
  const goNext = useQuizStore((s) => s.goNext)
  const goBack = useQuizStore((s) => s.goBack)
  const goTo = useQuizStore((s) => s.goTo)

  // Guard: índice salvo pode estar além do total se a lista de perguntas mudou.
  useEffect(() => {
    if (currentIndex >= TOTAL_QUESTIONS) goTo(TOTAL_QUESTIONS - 1)
  }, [currentIndex, goTo])

  const current = questions[Math.min(currentIndex, TOTAL_QUESTIONS - 1)]
  const isLast = currentIndex === TOTAL_QUESTIONS - 1

  const handleSelect = (optionId: OptionId) => {
    setAnswer(current.id, optionId)
  }

  const handleNext = () => {
    if (!selected) return
    if (isLast) {
      track(analyticsEvents.quizCompleted)
      navigate('/seus-dados')
      return
    }
    goNext()
  }

  return (
    <div className="flex flex-1 flex-col pb-24">
      <Container className="flex flex-1 flex-col py-8">
        <QuestionTransition questionKey={current.id} direction={direction}>
          <QuestionCard
            question={current}
            totalQuestions={TOTAL_QUESTIONS}
            currentIndex={currentIndex}
            selected={selected}
            onSelect={handleSelect}
          />
        </QuestionTransition>
      </Container>

      <QuestionNav
        canGoBack={currentIndex > 0}
        canGoNext={Boolean(selected)}
        isLast={isLast}
        onBack={goBack}
        onNext={handleNext}
      />
    </div>
  )
}
