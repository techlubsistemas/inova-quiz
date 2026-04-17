import type { Answers, BlockId, Question } from '@/types/quiz'

export type ProfileId = 'maduro' | 'em-evolucao' | 'reativo' | 'critico'

export interface Profile {
  id: ProfileId
  name: string
  description: string
  internalPitch: string
  range: [number, number]
}

export const PROFILES: Profile[] = [
  {
    id: 'maduro',
    name: 'Maduro',
    description:
      'Sua operação já é organizada, com processos estruturados. Ainda há espaço para otimizações pontuais e ganhos de escala.',
    internalPitch:
      'Venda por otimização marginal, integrações e certificações. Ciclo longo.',
    range: [0, 20],
  },
  {
    id: 'em-evolucao',
    name: 'Em evolução',
    description:
      'Você tem processos, mas com gaps importantes. Existem oportunidades claras para padronizar e ganhar eficiência.',
    internalPitch:
      'Venda por padronização e ganho de escala. ROI médio prazo.',
    range: [21, 40],
  },
  {
    id: 'reativo',
    name: 'Reativo',
    description:
      'A operação está no modo "apagar incêndios". Há grande potencial de economia ao estruturar lubrificação como processo.',
    internalPitch:
      'Venda pela dor de paradas e retrabalho. ROI rápido (3–6 meses).',
    range: [41, 60],
  },
  {
    id: 'critico',
    name: 'Crítico',
    description:
      'A planta opera com alto risco operacional. Uma abordagem estruturada de lubrificação pode gerar retorno expressivo em pouco tempo.',
    internalPitch:
      'Venda pela urgência e pelo custo de não agir. Payback < 3 meses.',
    range: [61, 80],
  },
]

export const MAX_SCORE = 80

export function calculateTotalScore(
  answers: Answers,
  questions: Question[],
): number {
  let total = 0
  for (const q of questions) {
    const optId = answers[q.id]
    if (!optId) continue
    const opt = q.options.find((o) => o.id === optId)
    if (opt) total += opt.score
  }
  return total
}

export function detectProfile(score: number): Profile {
  return (
    PROFILES.find((p) => score >= p.range[0] && score <= p.range[1]) ??
    PROFILES[PROFILES.length - 1]
  )
}

export interface PainPoint {
  questionId: string
  questionTitle: string
  blockId: BlockId
  score: number
  chosenOptionLabel: string
}

export function getTopPains(
  answers: Answers,
  questions: Question[],
  limit = 3,
): PainPoint[] {
  return questions
    .map<PainPoint | null>((q) => {
      const optId = answers[q.id]
      if (!optId) return null
      const opt = q.options.find((o) => o.id === optId)
      if (!opt) return null
      return {
        questionId: q.id,
        questionTitle: q.title,
        blockId: q.block,
        score: opt.score,
        chosenOptionLabel: opt.label,
      }
    })
    .filter((p): p is PainPoint => p !== null && p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

// Medianas para estimativa quantitativa de saving (uso interno, relatório do Gilson)
const PARADAS_MEDIAN: Record<string, number> = {
  a: 0.5,
  b: 3,
  c: 9,
  d: 15,
  e: 25,
}

const CUSTO_HORA_RANGE: Record<string, [number, number]> = {
  a: [500, 1000],
  b: [1000, 5000],
  c: [5000, 20000],
  d: [20000, 100000],
  e: [100000, 200000],
}

export interface SavingsEstimate {
  hasParadas: boolean
  hasCustoHora: boolean
  paradasCount: number | null
  custoHoraRange: [number, number] | null
  estimatedRange: [number, number] | null
}

export function estimateSavings(answers: Answers): SavingsEstimate {
  const q8 = answers.q8
  const q9 = answers.q9

  const paradasCount = q8 ? PARADAS_MEDIAN[q8] ?? null : null
  const custoHoraRange = q9 ? CUSTO_HORA_RANGE[q9] ?? null : null

  if (paradasCount != null && custoHoraRange) {
    // hipótese: 1h média por parada + 50% das paradas evitáveis com metodologia
    const saveFactor = 0.5
    return {
      hasParadas: true,
      hasCustoHora: true,
      paradasCount,
      custoHoraRange,
      estimatedRange: [
        paradasCount * custoHoraRange[0] * saveFactor,
        paradasCount * custoHoraRange[1] * saveFactor,
      ],
    }
  }

  return {
    hasParadas: q8 != null,
    hasCustoHora: q9 != null,
    paradasCount,
    custoHoraRange,
    estimatedRange: null,
  }
}
