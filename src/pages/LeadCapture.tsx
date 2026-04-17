import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Heading } from '@/components/ui'
import { LeadForm } from '@/components/lead'
import { selectIsQuizComplete, useQuizStore } from '@/store/quiz-store'

export default function LeadCapture() {
  const navigate = useNavigate()
  const quizComplete = useQuizStore(selectIsQuizComplete)

  useEffect(() => {
    if (!quizComplete) navigate('/diagnostico', { replace: true })
  }, [quizComplete, navigate])

  return (
    <Container className="flex flex-1 flex-col py-8">
      <Heading level={1}>Quase lá!</Heading>
      <p className="mt-2 text-sm text-muted-foreground">
        Preencha seus dados para receber o diagnóstico personalizado.
      </p>

      <div className="mt-6">
        <LeadForm />
      </div>
    </Container>
  )
}
