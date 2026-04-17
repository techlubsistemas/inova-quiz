import type { Question } from '@/types/quiz'

export const block3Questions: Question[] = [
  {
    id: 'q8',
    block: 3,
    title: 'Nos últimos 12 meses, quantas paradas não programadas tiveram origem em falha de lubrificação?',
    options: [
      { id: 'a', score: 0, label: 'Nenhuma ou até 1' },
      { id: 'b', score: 1, label: '2 a 5 paradas' },
      { id: 'c', score: 2, label: '6 a 12 paradas' },
      { id: 'd', score: 3, label: 'Mais de 12 paradas' },
      { id: 'e', score: 4, label: 'Acontece quase toda semana / não medimos' },
    ],
  },
  {
    id: 'q9',
    block: 3,
    title: 'Qual o custo médio por hora de parada não programada nas linhas críticas?',
    options: [
      { id: 'a', score: 0, label: 'Abaixo de R$ 1.000/h' },
      { id: 'b', score: 1, label: 'R$ 1.000–5.000/h' },
      { id: 'c', score: 2, label: 'R$ 5.000–20.000/h' },
      { id: 'd', score: 3, label: 'R$ 20.000–100.000/h' },
      { id: 'e', score: 4, label: 'Acima de R$ 100.000/h ou não sabemos calcular' },
    ],
  },
  {
    id: 'q10',
    block: 3,
    title: 'Qual a proporção atual entre manutenção preventiva e corretiva em lubrificação?',
    options: [
      { id: 'a', score: 0, label: '90%+ preventiva' },
      { id: 'b', score: 1, label: '70–90% preventiva' },
      { id: 'c', score: 2, label: '50–70% preventiva' },
      { id: 'd', score: 3, label: '30–50% preventiva' },
      { id: 'e', score: 4, label: 'Majoritariamente corretiva / não medimos' },
    ],
  },
]
