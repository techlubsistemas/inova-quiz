import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Loader2, Search } from 'lucide-react'
import { Button, Container, Heading } from '@/components/ui'
import { SelectField } from '@/components/lead/SelectField'
import { ApiError } from '@/lib/api'
import {
  listSubmissions,
  type ListFilters,
  type ListResponse,
  type QuizLeadStatus,
  type QuizProfile,
  type SubmissionListItem,
} from '@/admin/lib/admin-api'
import { PROFILE_OPTIONS, STATUS_OPTIONS } from '@/admin/lib/labels'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { AdminProfileBadge } from '@/admin/components/AdminProfileBadge'

const LIMIT = 20

export default function AdminSubmissionsList() {
  const [data, setData] = useState<ListResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<QuizLeadStatus | ''>('')
  const [profile, setProfile] = useState<QuizProfile | ''>('')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const timeoutId = setTimeout(() => setSearch(searchInput.trim()), 300)
    return () => clearTimeout(timeoutId)
  }, [searchInput])

  useEffect(() => {
    setPage(1)
  }, [status, profile, search])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    const filters: ListFilters = { page, limit: LIMIT }
    if (status) filters.status = status
    if (profile) filters.profile = profile
    if (search) filters.search = search

    listSubmissions(filters)
      .then((res) => {
        if (!cancelled) setData(res)
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : 'Não foi possível carregar os diagnósticos.',
          )
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [page, status, profile, search])

  const items = data?.items ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <Container className="py-6">
      <header className="mb-6 flex flex-col gap-1">
        <Heading level={1}>Diagnósticos</Heading>
        <p className="text-sm text-muted-foreground">
          {data ? `${data.total} diagnóstico(s) recebido(s).` : 'Carregando…'}
        </p>
      </header>

      <section
        aria-label="Filtros"
        className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="search"
            className="text-sm font-medium text-foreground"
          >
            Buscar
          </label>
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="search"
              type="search"
              placeholder="Empresa, nome ou e-mail"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-border bg-card pl-9 pr-3 text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none"
            />
          </div>
        </div>

        <SelectField
          id="status-filter"
          label="Status"
          placeholder="Todos"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(e) => setStatus(e.target.value as QuizLeadStatus | '')}
        />
        <SelectField
          id="profile-filter"
          label="Perfil"
          placeholder="Todos"
          options={PROFILE_OPTIONS}
          value={profile}
          onChange={(e) => setProfile(e.target.value as QuizProfile | '')}
        />
      </section>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-danger/40 bg-danger/5 p-3 text-sm text-danger"
        >
          {error}
        </div>
      )}

      {loading && !data && (
        <div className="flex items-center justify-center py-12 text-muted-foreground">
          <Loader2 size={20} className="mr-2 animate-spin" />
          Carregando…
        </div>
      )}

      {data && items.length === 0 && (
        <div className="rounded-xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Nenhum diagnóstico encontrado com esses filtros.
        </div>
      )}

      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <SubmissionRow item={item} />
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <nav
          aria-label="Paginação"
          className="mt-6 flex items-center justify-between gap-3"
        >
          <Button
            size="md"
            variant="secondary"
            disabled={page === 1 || loading}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={18} /> Anterior
          </Button>
          <span className="text-sm text-muted-foreground">
            Página {page} de {totalPages}
          </span>
          <Button
            size="md"
            variant="secondary"
            disabled={page === totalPages || loading}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Próxima <ChevronRight size={18} />
          </Button>
        </nav>
      )}
    </Container>
  )
}

function SubmissionRow({ item }: { item: SubmissionListItem }) {
  const date = new Date(item.createdAt).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
  return (
    <Link
      to={`/admin/diagnosticos/${item.id}`}
      className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
    >
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        <AdminProfileBadge profile={item.profile} />
        <span className="ml-auto text-xs text-muted-foreground tabular-nums">
          {date}
        </span>
      </div>
      <div>
        <p className="text-base font-semibold text-foreground">
          {item.leadEmpresa}
        </p>
        <p className="text-sm text-muted-foreground">
          {item.leadNome} · {item.leadCargo}
        </p>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{item.leadEmail}</span>
        <span className="font-semibold tabular-nums text-foreground">
          Score {item.score}/80
        </span>
      </div>
    </Link>
  )
}
