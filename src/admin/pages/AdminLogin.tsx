import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react'
import { Button, Container, Heading } from '@/components/ui'
import { Field } from '@/components/lead/Field'
import { ApiError } from '@/lib/api'
import { adminSignin } from '@/admin/lib/admin-api'
import { useAdminAuthStore } from '@/admin/store/admin-auth-store'

const loginSchema = z.object({
  email: z.string().trim().email({ message: 'E-mail inválido' }),
  password: z.string().min(1, { message: 'Informe sua senha' }),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function AdminLogin() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const setToken = useAdminAuthStore((s) => s.setToken)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = handleSubmit(async (data) => {
    setSubmitError(null)
    try {
      const { accessToken } = await adminSignin(data.email, data.password)
      setToken(accessToken)
      const redirect = searchParams.get('redirect') ?? '/admin/diagnosticos'
      navigate(redirect, { replace: true })
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.status === 401
            ? 'E-mail ou senha incorretos.'
            : err.message
          : 'Não foi possível entrar. Tente novamente.'
      setSubmitError(message)
    }
  })

  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <Container className="flex flex-1 flex-col items-center justify-center py-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex flex-col items-center text-center">
            <img src="/logos/logo.png" alt="TechLub" className="h-10 w-auto" />
            <Heading level={2} className="mt-6">
              Acesso administrativo
            </Heading>
            <p className="mt-2 text-sm text-muted-foreground">
              Entre para visualizar os diagnósticos recebidos.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
            <Field
              label="E-mail"
              type="email"
              inputMode="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <Field
              label="Senha"
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />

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
                  <Loader2 size={18} className="animate-spin" /> Entrando…
                </>
              ) : (
                <>
                  Entrar <ArrowRight size={18} />
                </>
              )}
            </Button>
          </form>
        </div>
      </Container>
    </div>
  )
}
