import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Button, Container, Heading } from '@/components/ui'
import { selectIsQuizComplete, useQuizStore } from '@/store/quiz-store'

export default function Result() {
  const navigate = useNavigate()

  const lead = useQuizStore((s) => s.lead)
  const quizComplete = useQuizStore(selectIsQuizComplete)

  useEffect(() => {
    if (!quizComplete) {
      navigate('/diagnostico', { replace: true })
      return
    }
    if (!lead) {
      navigate('/seus-dados', { replace: true })
    }
  }, [quizComplete, lead, navigate])

  const firstName = lead?.nome.trim().split(/\s+/)[0] ?? ''

  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CheckCircle2 size={36} strokeWidth={2} />
      </div>

      <Heading level={1} className="mt-6">
        {firstName ? `Obrigado, ${firstName}!` : 'Obrigado!'}
      </Heading>

      <p className="mt-3 max-w-sm text-sm text-muted-foreground sm:text-base">
        Recebemos suas respostas. Nossa equipe está analisando o diagnóstico e
        entrará em contato em até <strong className="text-foreground">1 dia útil</strong>{' '}
        com o relatório personalizado.
      </p>

      <Link to="/" className="mt-10 w-full max-w-xs">
        <Button fullWidth variant="secondary">
          Voltar ao início
        </Button>
      </Link>
    </Container>
  )
}
