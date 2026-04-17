import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui'
import { Field } from './Field'
import { SelectField } from './SelectField'
import { CheckboxField } from './CheckboxField'
import { maskPhoneBR } from '@/lib/mask'
import { submitQuizSubmission } from '@/lib/submit'
import { ApiError } from '@/lib/api'
import { analyticsEvents, track } from '@/lib/analytics'
import { useQuizStore } from '@/store/quiz-store'
import { EQUIPAMENTOS_OPTIONS, leadSchema, type Lead } from '@/types/lead'

export function LeadForm() {
  const navigate = useNavigate()
  const lead = useQuizStore((s) => s.lead)
  const answers = useQuizStore((s) => s.answers)
  const setLead = useQuizStore((s) => s.setLead)
  const setSubmissionId = useQuizStore((s) => s.setSubmissionId)

  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    mode: 'onBlur',
    defaultValues: lead ?? {
      nome: '',
      empresa: '',
      cargo: '',
      email: '',
      telefone: '',
      equipamentos: '',
      aceite: false,
    },
  })

  const onSubmit = handleSubmit(async (data) => {
    setSubmitError(null)
    try {
      const { id } = await submitQuizSubmission(data, answers)
      setLead(data)
      setSubmissionId(id)
      track(analyticsEvents.leadSubmitted)
      navigate('/resultado')
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Não foi possível enviar seu diagnóstico agora. Tente novamente em instantes.'
      setSubmitError(message)
    }
  })

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4"
      noValidate
      aria-label="Dados para receber o diagnóstico"
    >
      <Field
        label="Nome completo"
        autoComplete="name"
        error={errors.nome?.message}
        {...register('nome')}
      />
      <Field
        label="Empresa"
        autoComplete="organization"
        error={errors.empresa?.message}
        {...register('empresa')}
      />
      <Field
        label="Cargo"
        autoComplete="organization-title"
        error={errors.cargo?.message}
        {...register('cargo')}
      />
      <Field
        label="E-mail corporativo"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Controller
        control={control}
        name="telefone"
        render={({ field }) => (
          <Field
            label="Telefone / WhatsApp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            name={field.name}
            ref={field.ref}
            value={field.value ?? ''}
            onBlur={field.onBlur}
            onChange={(e) => field.onChange(maskPhoneBR(e.target.value))}
            error={errors.telefone?.message}
          />
        )}
      />

      <SelectField
        label="Nº aproximado de equipamentos"
        optional
        options={EQUIPAMENTOS_OPTIONS}
        error={errors.equipamentos?.message}
        {...register('equipamentos')}
      />

      <CheckboxField error={errors.aceite?.message} {...register('aceite')}>
        Autorizo o contato da TechLub com o resultado do meu diagnóstico e
        informações sobre soluções de lubrificação industrial, conforme a LGPD.
      </CheckboxField>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/5 p-3 text-sm text-danger"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="mt-2">
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Enviando…
          </>
        ) : (
          <>
            Ver meu diagnóstico <ArrowRight size={18} />
          </>
        )}
      </Button>
    </form>
  )
}
