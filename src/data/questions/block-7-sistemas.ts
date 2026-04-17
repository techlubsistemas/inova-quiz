import type { Question } from '@/types/quiz'

export const block7Questions: Question[] = [
  {
    id: 'q19',
    block: 7,
    title: 'Qual sistema é usado hoje para gestão de manutenção/lubrificação?',
    options: [
      { id: 'a', score: 0, label: 'CMMS especializado em lubrificação, totalmente aderente' },
      { id: 'b', score: 1, label: 'Módulo de manutenção de ERP (SAP PM, Maximo, Engeman)' },
      { id: 'c', score: 2, label: 'Sistema genérico adaptado ou CMMS simples' },
      { id: 'd', score: 3, label: 'Planilhas Excel / Google Sheets' },
      { id: 'e', score: 4, label: 'Papel, WhatsApp ou nada formal' },
    ],
  },
  {
    id: 'q20',
    block: 7,
    title: 'Se você pudesse resolver uma dor prioritária em lubrificação, qual seria?',
    options: [
      { id: 'a', score: 0, label: 'Otimizar ainda mais um processo que já funciona bem' },
      { id: 'b', score: 1, label: 'Melhorar os indicadores e a visibilidade gerencial' },
      { id: 'c', score: 2, label: 'Reduzir desperdício de lubrificantes e custos de insumo' },
      { id: 'd', score: 3, label: 'Garantir execução e rastreabilidade das rotinas' },
      { id: 'e', score: 4, label: 'Parar de ter paradas não programadas por falha de lubrificação' },
    ],
  },
]
