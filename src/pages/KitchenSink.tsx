import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  Button,
  Container,
  Heading,
  OptionCard,
  ProgressBar,
  Transition,
} from '@/components/ui'

const mockOptions = [
  { letter: 'a' as const, label: 'Menos de 100 pontos, todos cadastrados e mapeados' },
  { letter: 'b' as const, label: '100–500 pontos, com cadastro parcial' },
  { letter: 'c' as const, label: '500–2.000 pontos, cadastro desatualizado' },
  { letter: 'd' as const, label: 'Mais de 2.000 pontos, sem cadastro formal' },
  { letter: 'e' as const, label: 'Não sabemos ao certo quantos pontos temos' },
]

export default function KitchenSink() {
  const [selected, setSelected] = useState<string | null>(null)
  const [progress, setProgress] = useState(6)

  return (
    <main className="min-h-svh bg-surface py-8">
      <Container className="space-y-10">
        <Transition>
          <section className="flex flex-col items-center text-center">
            <img src="/logos/logo.png" alt="TechLub" className="h-12 w-auto" />
            <p className="mt-3 text-sm text-muted-foreground">Kitchen Sink — Design System v1</p>
          </section>
        </Transition>

        <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <Heading level={3}>ProgressBar</Heading>
          <ProgressBar value={progress} total={20} label="Progresso do diagnóstico" />
          <div className="flex gap-2">
            <Button
              size="md"
              variant="secondary"
              onClick={() => setProgress((p) => Math.max(0, p - 1))}
            >
              -1
            </Button>
            <Button
              size="md"
              variant="secondary"
              onClick={() => setProgress((p) => Math.min(20, p + 1))}
            >
              +1
            </Button>
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <Heading level={3}>Heading</Heading>
          <Heading level={1}>Heading nível 1</Heading>
          <Heading level={2}>Heading nível 2</Heading>
          <Heading level={3}>Heading nível 3</Heading>
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <Heading level={3}>Button</Heading>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary lg</Button>
            <Button variant="secondary">Secondary lg</Button>
            <Button variant="ghost">Ghost lg</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="md" variant="primary">Primary md</Button>
            <Button size="md" variant="secondary">Secondary md</Button>
            <Button size="md" variant="ghost">Ghost md</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button disabled>Disabled</Button>
            <Button>
              Próxima <ArrowRight size={18} />
            </Button>
          </div>
          <Button fullWidth>Full width</Button>
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <Heading level={3}>OptionCard (radiogroup)</Heading>
          <p className="text-sm text-muted-foreground">
            Qual o porte da operação em pontos de lubrificação?
          </p>
          <div role="radiogroup" className="flex flex-col gap-3">
            {mockOptions.map((opt) => (
              <OptionCard
                key={opt.letter}
                letter={opt.letter}
                label={opt.label}
                selected={selected === opt.letter}
                onSelect={() => setSelected(opt.letter)}
              />
            ))}
          </div>
        </section>
      </Container>
    </main>
  )
}
