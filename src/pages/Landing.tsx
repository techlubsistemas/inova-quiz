import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Clock, Lock, RotateCcw, ShieldCheck } from 'lucide-react'
import { Button, Container, Heading } from '@/components/ui'
import {
  selectHasProgress,
  selectIsQuizComplete,
  useQuizStore,
} from '@/store/quiz-store'
import { analyticsEvents, track } from '@/lib/analytics'

export default function Landing() {
  const navigate = useNavigate()
  const hasProgress = useQuizStore(selectHasProgress)
  const quizComplete = useQuizStore(selectIsQuizComplete)
  const hasLead = useQuizStore((s) => Boolean(s.lead))
  const reset = useQuizStore((s) => s.reset)

  const canViewResult = quizComplete && hasLead
  const primaryLabel = canViewResult
    ? 'Ver meu diagnóstico'
    : hasProgress
      ? 'Continuar diagnóstico'
      : 'Começar diagnóstico'
  const primaryTarget = canViewResult ? '/resultado' : '/diagnostico'

  const handleRestart = () => {
    reset()
    track(analyticsEvents.quizStarted, { from: 'restart' })
    navigate('/diagnostico')
  }

  const handleStart = () => {
    if (!hasProgress && !canViewResult) {
      track(analyticsEvents.quizStarted, { from: 'landing' })
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <Container className="flex flex-1 flex-col items-center py-10 text-center">
        <img src="/logos/logo.png" alt="TechLub" className="h-12 w-auto" />

        <div className="mt-10 flex flex-1 flex-col items-center justify-center">
          <Heading level={1} className="max-w-md">
            Quanto sua planta pode economizar com lubrificação inteligente?
          </Heading>
          <p className="mt-4 max-w-md text-base text-muted-foreground">
            Responda 20 perguntas rápidas e receba um diagnóstico com as
            oportunidades de economia na sua operação.
          </p>

          <ul className="mt-8 grid w-full max-w-md gap-3 text-left text-sm">
            <li className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">5 minutos</strong> para responder
                — múltipla escolha, sem texto livre.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-primary" />
              <span>
                Diagnóstico personalizado com perfil de maturidade e
                oportunidades de cost-saving.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
              <Lock size={18} className="mt-0.5 shrink-0 text-primary" />
              <span>
                Suas respostas são{' '}
                <strong className="text-foreground">confidenciais</strong>. Usadas
                apenas para gerar seu relatório.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex w-full max-w-md flex-col gap-2">
          <Link to={primaryTarget} onClick={handleStart}>
            <Button fullWidth>
              {primaryLabel} <ArrowRight size={18} />
            </Button>
          </Link>
          {(hasProgress || canViewResult) && (
            <Button
              variant="ghost"
              fullWidth
              size="md"
              onClick={handleRestart}
              aria-label="Recomeçar o diagnóstico do zero"
            >
              <RotateCcw size={16} /> Recomeçar do zero
            </Button>
          )}
        </div>
      </Container>
    </div>
  )
}
