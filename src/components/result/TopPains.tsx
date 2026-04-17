import { getBlock } from '@/data/blocks'
import type { PainPoint } from '@/lib/scoring'

interface TopPainsProps {
  pains: PainPoint[]
}

export function TopPains({ pains }: TopPainsProps) {
  if (pains.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
        Não identificamos pontos críticos nas suas respostas — sua operação
        está bem ajustada.
      </div>
    )
  }

  return (
    <ol className="flex flex-col gap-3">
      {pains.map((p, index) => {
        const block = getBlock(p.blockId)
        return (
          <li
            key={p.questionId}
            className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
          >
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {block.shortName}
              </span>
              <span className="text-sm font-medium text-foreground">
                {p.questionTitle}
              </span>
              <span className="text-xs text-muted-foreground">
                Sua resposta: {p.chosenOptionLabel}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
