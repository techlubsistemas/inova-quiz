import type { Question } from '@/types/quiz'

export const block6Questions: Question[] = [
  {
    id: 'q16',
    block: 6,
    title: 'Quais indicadores de lubrificação o gestor acompanha hoje?',
    options: [
      { id: 'a', score: 0, label: 'Aderência ao plano, MTBF, consumo por equipamento e custo/ponto — em dashboard em tempo real' },
      { id: 'b', score: 1, label: 'Aderência ao plano + consumo total, relatório mensal' },
      { id: 'c', score: 2, label: 'Apenas custo total e número de falhas' },
      { id: 'd', score: 3, label: 'Acompanhamos de forma informal' },
      { id: 'e', score: 4, label: 'Não temos indicadores de lubrificação' },
    ],
  },
  {
    id: 'q17',
    block: 6,
    title: 'Quanto tempo por semana o gestor/planejador gasta compilando relatórios de manutenção?',
    options: [
      { id: 'a', score: 0, label: 'Menos de 1 hora — relatórios automáticos' },
      { id: 'b', score: 1, label: '1–3 horas' },
      { id: 'c', score: 2, label: '4–8 horas' },
      { id: 'd', score: 3, label: '8–15 horas' },
      { id: 'e', score: 4, label: 'Mais de 15 horas / é uma pessoa dedicada a isso' },
    ],
  },
  {
    id: 'q18',
    block: 6,
    title: 'Como a planta se prepara para auditorias (ISO, cliente, matriz)?',
    options: [
      { id: 'a', score: 0, label: 'Relatório pronto em 1 clique — histórico auditável completo' },
      { id: 'b', score: 1, label: 'Preparação em 1–2 dias com dados do sistema' },
      { id: 'c', score: 2, label: 'Preparação em uma semana compilando múltiplas fontes' },
      { id: 'd', score: 3, label: 'Corrida de última hora, envolvendo várias pessoas' },
      { id: 'e', score: 4, label: 'Não passamos por auditorias formais de lubrificação' },
    ],
  },
]
