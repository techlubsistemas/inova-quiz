import type { Question } from '@/types/quiz'
import { block1Questions } from './block-1-contexto'
import { block2Questions } from './block-2-processo'
import { block3Questions } from './block-3-falhas'
import { block4Questions } from './block-4-consumo'
import { block5Questions } from './block-5-pessoas'
import { block6Questions } from './block-6-gestao'
import { block7Questions } from './block-7-sistemas'

export const questions: Question[] = [
  ...block1Questions,
  ...block2Questions,
  ...block3Questions,
  ...block4Questions,
  ...block5Questions,
  ...block6Questions,
  ...block7Questions,
]

export const TOTAL_QUESTIONS = questions.length
