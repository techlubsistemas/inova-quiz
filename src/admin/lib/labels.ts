import type { QuizLeadStatus, QuizProfile } from './admin-api'

export const STATUS_LABELS: Record<QuizLeadStatus, string> = {
  NEW: 'Novo',
  CONTACTED: 'Contatado',
  IN_NEGOTIATION: 'Em negociação',
  WON: 'Ganho',
  LOST: 'Perdido',
}

export const STATUS_OPTIONS: { value: QuizLeadStatus; label: string }[] = [
  { value: 'NEW', label: STATUS_LABELS.NEW },
  { value: 'CONTACTED', label: STATUS_LABELS.CONTACTED },
  { value: 'IN_NEGOTIATION', label: STATUS_LABELS.IN_NEGOTIATION },
  { value: 'WON', label: STATUS_LABELS.WON },
  { value: 'LOST', label: STATUS_LABELS.LOST },
]

export const PROFILE_LABELS: Record<QuizProfile, string> = {
  MADURO: 'Maduro',
  EM_EVOLUCAO: 'Em evolução',
  REATIVO: 'Reativo',
  CRITICO: 'Crítico',
}

export const PROFILE_OPTIONS: { value: QuizProfile; label: string }[] = [
  { value: 'MADURO', label: PROFILE_LABELS.MADURO },
  { value: 'EM_EVOLUCAO', label: PROFILE_LABELS.EM_EVOLUCAO },
  { value: 'REATIVO', label: PROFILE_LABELS.REATIVO },
  { value: 'CRITICO', label: PROFILE_LABELS.CRITICO },
]
