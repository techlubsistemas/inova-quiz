import type { Question } from '@/types/quiz'

export const block4Questions: Question[] = [
  {
    id: 'q11',
    block: 4,
    title: 'Qual o controle sobre o gasto anual com lubrificantes?',
    options: [
      { id: 'a', score: 0, label: 'Gasto controlado por equipamento, com metas e desvios monitorados' },
      { id: 'b', score: 1, label: 'Gasto total conhecido e acompanhado mensalmente' },
      { id: 'c', score: 2, label: 'Conhecemos o gasto anual, mas sem detalhamento' },
      { id: 'd', score: 3, label: 'Sabemos aproximadamente, mas não há controle' },
      { id: 'e', score: 4, label: 'Não temos visibilidade sobre esse custo' },
    ],
  },
  {
    id: 'q12',
    block: 4,
    title: 'Já ocorreu falta ou vencimento de lubrificante em estoque nos últimos 12 meses?',
    options: [
      { id: 'a', score: 0, label: 'Nunca — temos controle automatizado de estoque' },
      { id: 'b', score: 1, label: 'Raramente — estoque de segurança funciona bem' },
      { id: 'c', score: 2, label: 'Algumas vezes, mas sem impacto em produção' },
      { id: 'd', score: 3, label: 'Sim, já causou atraso em manutenção' },
      { id: 'e', score: 4, label: 'Sim, já causou parada de equipamento' },
    ],
  },
  {
    id: 'q13',
    block: 4,
    title: 'Como é medido o consumo real vs. o consumo especificado por equipamento?',
    options: [
      { id: 'a', score: 0, label: 'Comparação automática com alertas de desvio' },
      { id: 'b', score: 1, label: 'Medição periódica manual, com análise de desvios' },
      { id: 'c', score: 2, label: 'Medição esporádica, sem análise sistemática' },
      { id: 'd', score: 3, label: 'Não medimos — reabastecemos conforme necessidade' },
      { id: 'e', score: 4, label: '"Colocamos até vazar um pouco para garantir"' },
    ],
  },
]
