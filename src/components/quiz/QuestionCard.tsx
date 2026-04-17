import { Heading, OptionCard } from '@/components/ui'
import { getBlock } from '@/data/blocks'
import type { OptionId, Question } from '@/types/quiz'

interface QuestionCardProps {
  question: Question
  totalQuestions: number
  currentIndex: number
  selected?: OptionId
  onSelect: (optionId: OptionId) => void
}

export function QuestionCard({
  question,
  totalQuestions,
  currentIndex,
  selected,
  onSelect,
}: QuestionCardProps) {
  const block = getBlock(question.block)

  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">
          {block.shortName}
        </span>
        <span>
          Pergunta {currentIndex + 1} de {totalQuestions}
        </span>
      </div>
      <Heading level={2} className="mt-3">
        {question.title}
      </Heading>
      <div
        role="radiogroup"
        aria-label={question.title}
        className="mt-6 flex flex-col gap-3"
      >
        {question.options.map((opt) => (
          <OptionCard
            key={opt.id}
            letter={opt.id}
            label={opt.label}
            selected={selected === opt.id}
            onSelect={() => onSelect(opt.id)}
          />
        ))}
      </div>
    </div>
  )
}
