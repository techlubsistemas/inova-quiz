import type { Question } from '@/types/quiz'

export const block5Questions: Question[] = [
  {
    id: 'q14',
    block: 5,
    title: 'Como um novo colaborador aprende a rotina de lubrificação?',
    options: [
      { id: 'a', score: 0, label: 'App guia ponto a ponto com instruções padronizadas' },
      { id: 'b', score: 1, label: 'Material formal de treinamento + acompanhamento' },
      { id: 'c', score: 2, label: 'Apostila antiga + acompanhamento informal' },
      { id: 'd', score: 3, label: 'Acompanha um colega mais experiente por um período' },
      { id: 'e', score: 4, label: 'Aprende fazendo, sem material formal' },
    ],
  },
  {
    id: 'q15',
    block: 5,
    title: 'A equipe possui treinamento periódico ou certificação em lubrificação?',
    options: [
      { id: 'a', score: 0, label: 'Sim, com certificações reconhecidas (MLT, MLA, ICML)' },
      { id: 'b', score: 1, label: 'Treinamento interno formal, periódico' },
      { id: 'c', score: 2, label: 'Treinamento esporádico, quando há troca de fornecedor' },
      { id: 'd', score: 3, label: 'Treinamento apenas no onboarding' },
      { id: 'e', score: 4, label: 'Não há treinamento estruturado' },
    ],
  },
]
