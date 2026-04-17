import type { Question } from '@/types/quiz'

export const block1Questions: Question[] = [
  {
    id: 'q1',
    block: 1,
    title: 'Qual o porte da operação em pontos de lubrificação?',
    options: [
      { id: 'a', score: 0, label: 'Menos de 100 pontos, todos cadastrados e mapeados' },
      { id: 'b', score: 1, label: '100–500 pontos, com cadastro parcial' },
      { id: 'c', score: 2, label: '500–2.000 pontos, cadastro desatualizado' },
      { id: 'd', score: 3, label: 'Mais de 2.000 pontos, sem cadastro formal' },
      { id: 'e', score: 4, label: 'Não sabemos ao certo quantos pontos temos' },
    ],
  },
  {
    id: 'q2',
    block: 1,
    title: 'Quantos colaboradores executam lubrificação e qual a dedicação?',
    options: [
      { id: 'a', score: 0, label: 'Equipe dedicada, exclusiva e treinada' },
      { id: 'b', score: 1, label: 'Equipe dedicada, mas acumula outras funções pontualmente' },
      { id: 'c', score: 2, label: 'Mecânicos fazem junto com outras atividades' },
      { id: 'd', score: 3, label: 'Qualquer operador disponível no momento' },
      { id: 'e', score: 4, label: 'Não há responsável claramente definido' },
    ],
  },
  {
    id: 'q3',
    block: 1,
    title: 'Qual o regime de operação da planta?',
    options: [
      { id: 'a', score: 0, label: 'Turno único, 5 dias/semana' },
      { id: 'b', score: 1, label: 'Dois turnos, 5–6 dias/semana' },
      { id: 'c', score: 2, label: 'Três turnos com paradas programadas' },
      { id: 'd', score: 3, label: '24/7 com paradas programadas mensais' },
      { id: 'e', score: 4, label: '24/7 contínuo — qualquer parada é crítica' },
    ],
  },
]
