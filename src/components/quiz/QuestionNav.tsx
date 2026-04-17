import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button, Container } from '@/components/ui'

interface QuestionNavProps {
  canGoBack: boolean
  canGoNext: boolean
  isLast: boolean
  onBack: () => void
  onNext: () => void
}

export function QuestionNav({
  canGoBack,
  canGoNext,
  isLast,
  onBack,
  onNext,
}: QuestionNavProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-background/95 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Container className="flex items-center justify-between gap-3 py-3">
        <Button
          size="md"
          variant="ghost"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Voltar para a pergunta anterior"
        >
          <ArrowLeft size={18} /> Voltar
        </Button>
        <Button
          size="md"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={isLast ? 'Finalizar diagnóstico' : 'Ir para a próxima pergunta'}
        >
          {isLast ? 'Finalizar' : 'Próxima'} <ArrowRight size={18} />
        </Button>
      </Container>
    </div>
  )
}
