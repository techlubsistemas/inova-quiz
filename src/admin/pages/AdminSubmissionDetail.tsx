import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2, Save } from 'lucide-react'
import { Button, Container, Heading } from '@/components/ui'
import { SelectField } from '@/components/lead/SelectField'
import { ApiError } from '@/lib/api'
import {
  getSubmission,
  updateSubmission,
  type QuizLeadStatus,
  type SubmissionDetail,
} from '@/admin/lib/admin-api'
import { STATUS_OPTIONS } from '@/admin/lib/labels'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { AdminProfileBadge } from '@/admin/components/AdminProfileBadge'
import { questions } from '@/data/questions'
import { getBlock } from '@/data/blocks'
import { PROFILES } from '@/lib/scoring'

export default function AdminSubmissionDetail() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<SubmissionDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [status, setStatus] = useState<QuizLeadStatus>('NEW')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    setLoading(true)
    setError(null)
    getSubmission(id)
      .then((res) => {
        if (cancelled) return
        setData(res)
        setStatus(res.status)
        setNotes(res.notes ?? '')
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : 'Não foi possível carregar o diagnóstico.',
          )
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id])

  const handleSave = async () => {
    if (!id || !data) return
    setSaving(true)
    setSaveError(null)
    setSaveMsg(null)
    try {
      const updated = await updateSubmission(id, {
        status,
        notes: notes.trim() ? notes : null,
      })
      setData(updated)
      setSaveMsg('Alterações salvas.')
    } catch (err) {
      setSaveError(
        err instanceof ApiError
          ? err.message
          : 'Não foi possível salvar. Tente novamente.',
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <Container className="flex flex-1 items-center justify-center py-10 text-muted-foreground">
        <Loader2 size={20} className="mr-2 animate-spin" />
        Carregando…
      </Container>
    )
  }

  if (error || !data) {
    return (
      <Container className="py-6">
        <Link
          to="/admin/diagnosticos"
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
        >
          <ArrowLeft size={16} /> Voltar
        </Link>
        <div
          role="alert"
          className="mt-6 rounded-xl border border-danger/40 bg-danger/5 p-3 text-sm text-danger"
        >
          {error ?? 'Diagnóstico não encontrado.'}
        </div>
      </Container>
    )
  }

  const profileInfo = PROFILES.find(
    (p) => p.id === mapProfileToFrontend(data.profile),
  )
  const createdAt = new Date(data.createdAt).toLocaleString('pt-BR')

  return (
    <Container className="flex flex-col gap-8 py-6">
      <div>
        <Link
          to="/admin/diagnosticos"
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
        >
          <ArrowLeft size={16} /> Voltar
        </Link>
        <Heading level={1} className="mt-3">
          {data.leadEmpresa}
        </Heading>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <StatusBadge status={data.status} />
          <AdminProfileBadge profile={data.profile} />
          <span className="text-xs text-muted-foreground">Recebido em {createdAt}</span>
        </div>
      </div>

      <section className="rounded-2xl border border-border bg-card p-5">
        <Heading level={3}>Lead</Heading>
        <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <LeadField label="Nome" value={data.leadNome} />
          <LeadField label="Cargo" value={data.leadCargo} />
          <LeadField label="E-mail" value={data.leadEmail} />
          <LeadField label="Telefone" value={data.leadTelefone} />
          {data.leadEquipamentos && (
            <LeadField label="Nº equipamentos" value={data.leadEquipamentos} />
          )}
          {data.utmSource && (
            <LeadField
              label="UTM"
              value={[data.utmSource, data.utmMedium, data.utmCampaign]
                .filter(Boolean)
                .join(' · ')}
            />
          )}
        </dl>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5">
        <Heading level={3}>Score e perfil</Heading>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-4xl font-bold text-foreground tabular-nums">
            {data.score}
          </span>
          <span className="text-sm text-muted-foreground">/ 80</span>
        </div>
        {profileInfo && (
          <p className="mt-3 text-sm text-foreground">{profileInfo.description}</p>
        )}
        {profileInfo && (
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3 text-sm">
            <p className="font-semibold text-primary">Pitch sugerido</p>
            <p className="mt-1 text-foreground">{profileInfo.internalPitch}</p>
          </div>
        )}
      </section>

      <section>
        <Heading level={3}>Top 3 dores</Heading>
        <ol className="mt-3 flex flex-col gap-3">
          {data.topPainIds.map((qid, idx) => {
            const q = questions.find((x) => x.id === qid)
            if (!q) return null
            const chosen = data.answers[qid]
            const option = q.options.find((o) => o.id === chosen)
            const block = getBlock(q.block)
            return (
              <li
                key={qid}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {block.shortName}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {q.title}
                  </p>
                  {option && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Resposta: <span className="uppercase">{option.id}</span> — {option.label}
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <section>
        <Heading level={3}>Todas as respostas</Heading>
        <ul className="mt-3 flex flex-col gap-2">
          {questions.map((q) => {
            const chosen = data.answers[q.id]
            const option = q.options.find((o) => o.id === chosen)
            const block = getBlock(q.block)
            return (
              <li
                key={q.id}
                className="flex flex-col gap-1 rounded-xl border border-border bg-card p-3"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{q.id.toUpperCase()}</span>
                  <span>·</span>
                  <span>{block.shortName}</span>
                </div>
                <p className="text-sm font-medium text-foreground">{q.title}</p>
                {option ? (
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold uppercase text-foreground">
                      {option.id}
                    </span>{' '}
                    — {option.label}
                    <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                      {option.score} pts
                    </span>
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">Sem resposta</p>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5">
        <Heading level={3}>Gestão do lead</Heading>
        <div className="mt-4 flex flex-col gap-4">
          <SelectField
            id="status-edit"
            label="Status"
            placeholder="Selecione"
            options={STATUS_OPTIONS}
            value={status}
            onChange={(e) => setStatus(e.target.value as QuizLeadStatus)}
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="notes" className="text-sm font-medium text-foreground">
              Anotações
            </label>
            <textarea
              id="notes"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Histórico da conversa, próximos passos, observações…"
              className="w-full rounded-xl border-2 border-border bg-card p-3 text-sm text-foreground focus-visible:border-primary focus-visible:outline-none"
            />
          </div>

          {saveError && (
            <div
              role="alert"
              className="rounded-xl border border-danger/40 bg-danger/5 p-3 text-sm text-danger"
            >
              {saveError}
            </div>
          )}
          {saveMsg && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              {saveMsg}
            </div>
          )}

          <Button onClick={handleSave} disabled={saving} className="mt-1">
            {saving ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Salvando…
              </>
            ) : (
              <>
                <Save size={18} /> Salvar alterações
              </>
            )}
          </Button>
        </div>
      </section>
    </Container>
  )
}

function LeadField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-foreground">{value}</dd>
    </div>
  )
}

function mapProfileToFrontend(
  profile: SubmissionDetail['profile'],
): 'maduro' | 'em-evolucao' | 'reativo' | 'critico' {
  switch (profile) {
    case 'MADURO':
      return 'maduro'
    case 'EM_EVOLUCAO':
      return 'em-evolucao'
    case 'REATIVO':
      return 'reativo'
    case 'CRITICO':
      return 'critico'
  }
}
