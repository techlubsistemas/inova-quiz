import { apiRequest, ApiError } from '@/lib/api'
import { useAdminAuthStore } from '@/admin/store/admin-auth-store'

interface AdminRequestInit {
  method?: string
  body?: BodyInit | null
  headers?: Record<string, string>
  signal?: AbortSignal
}

async function adminRequest<T>(path: string, init: AdminRequestInit = {}): Promise<T> {
  const token = useAdminAuthStore.getState().token
  if (!token) {
    throw new ApiError(401, 'Sessão expirada. Entre novamente.')
  }
  try {
    return await apiRequest<T>(path, { ...init, token })
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      useAdminAuthStore.getState().logout()
    }
    throw err
  }
}

export interface SigninResponse {
  accessToken: string
}

export async function adminSignin(email: string, password: string) {
  return apiRequest<SigninResponse>('/admin/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export interface AssignedToRef {
  id: string
  name: string
  email: string
}

export type QuizLeadStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'IN_NEGOTIATION'
  | 'WON'
  | 'LOST'

export type QuizProfile = 'MADURO' | 'EM_EVOLUCAO' | 'REATIVO' | 'CRITICO'

export interface SubmissionListItem {
  id: string
  createdAt: string
  leadNome: string
  leadEmpresa: string
  leadCargo: string
  leadEmail: string
  leadTelefone: string
  score: number
  profile: QuizProfile
  status: QuizLeadStatus
  contactedAt: string | null
  assignedTo: AssignedToRef | null
}

export interface SubmissionDetail extends SubmissionListItem {
  updatedAt: string
  leadEquipamentos: string | null
  answers: Record<string, 'a' | 'b' | 'c' | 'd' | 'e'>
  topPainIds: string[]
  notes: string | null
  utmSource: string | null
  utmMedium: string | null
  utmCampaign: string | null
}

export interface ListResponse {
  items: SubmissionListItem[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ListFilters {
  page?: number
  limit?: number
  status?: QuizLeadStatus
  profile?: QuizProfile
  search?: string
}

export async function listSubmissions(filters: ListFilters) {
  const params = new URLSearchParams()
  if (filters.page) params.set('page', String(filters.page))
  if (filters.limit) params.set('limit', String(filters.limit))
  if (filters.status) params.set('status', filters.status)
  if (filters.profile) params.set('profile', filters.profile)
  if (filters.search) params.set('search', filters.search)
  const qs = params.toString()
  return adminRequest<ListResponse>(
    `/admin/quiz-submissions${qs ? `?${qs}` : ''}`,
  )
}

export async function getSubmission(id: string) {
  return adminRequest<SubmissionDetail>(`/admin/quiz-submissions/${id}`)
}

export interface UpdateSubmissionPayload {
  status?: QuizLeadStatus
  notes?: string | null
  assignedToId?: string | null
}

export async function updateSubmission(
  id: string,
  payload: UpdateSubmissionPayload,
) {
  return adminRequest<SubmissionDetail>(`/admin/quiz-submissions/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}
