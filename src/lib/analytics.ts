type Props = Record<string, string | number | boolean>

const DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN
const ENDPOINT =
  import.meta.env.VITE_PLAUSIBLE_ENDPOINT ?? 'https://plausible.io/api/event'

/**
 * Dispara um evento de analytics se o Plausible estiver configurado.
 * Caso contrário é um no-op silencioso — não falha o fluxo.
 * Usar para sinais de conversão de alto valor, não para cada interação.
 */
export function track(event: string, props?: Props) {
  if (!DOMAIN || typeof window === 'undefined') return
  try {
    void fetch(ENDPOINT, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        domain: DOMAIN,
        name: event,
        url: window.location.href,
        referrer: document.referrer || undefined,
        props,
      }),
    }).catch(() => {})
  } catch {
    // silenciado: analytics nunca deve interromper fluxo do usuário
  }
}

export const analyticsEvents = {
  quizStarted: 'quiz_started',
  quizCompleted: 'quiz_completed',
  leadSubmitted: 'lead_submitted',
} as const
