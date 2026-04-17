import { apiRequest } from './api'
import type { Answers } from '@/types/quiz'
import type { Lead } from '@/types/lead'

interface SubmitPayload {
  leadNome: string
  leadEmpresa: string
  leadCargo: string
  leadEmail: string
  leadTelefone: string
  leadEquipamentos?: string
  answers: Answers
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
}

interface SubmitResponse {
  id: string
  createdAt: string
}

export async function submitQuizSubmission(
  lead: Lead,
  answers: Answers,
  signal?: AbortSignal,
): Promise<SubmitResponse> {
  const utm = readUtmFromUrl()
  const payload: SubmitPayload = {
    leadNome: lead.nome,
    leadEmpresa: lead.empresa,
    leadCargo: lead.cargo,
    leadEmail: lead.email,
    leadTelefone: lead.telefone,
    leadEquipamentos: lead.equipamentos || undefined,
    answers,
    ...utm,
  }

  return apiRequest<SubmitResponse>('/public/quiz-submissions', {
    method: 'POST',
    body: JSON.stringify(payload),
    signal,
  })
}

function readUtmFromUrl() {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const utmSource = params.get('utm_source') ?? undefined
  const utmMedium = params.get('utm_medium') ?? undefined
  const utmCampaign = params.get('utm_campaign') ?? undefined
  return { utmSource, utmMedium, utmCampaign }
}
