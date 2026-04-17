import { MessageCircle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui'
import { CONTACT } from '@/config/contact'

interface NextStepsProps {
  onRestart: () => void
}

export function NextSteps({ onRestart }: NextStepsProps) {
  return (
    <div className="flex flex-col gap-3">
      <a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full"
      >
        <Button fullWidth>
          <MessageCircle size={18} /> Falar com um especialista
        </Button>
      </a>

      <Button variant="ghost" size="md" onClick={onRestart}>
        <RotateCcw size={16} /> Refazer diagnóstico
      </Button>
    </div>
  )
}
