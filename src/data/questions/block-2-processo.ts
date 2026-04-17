import type { Question } from '@/types/quiz'

export const block2Questions: Question[] = [
  {
    id: 'q4',
    block: 2,
    title: 'Como as rotas de lubrificação são planejadas hoje?',
    options: [
      { id: 'a', score: 0, label: 'Plano formal por equipamento, revisado periodicamente, digital' },
      { id: 'b', score: 1, label: 'Plano formal em planilha, atualizado ocasionalmente' },
      { id: 'c', score: 2, label: 'Plano antigo em papel/planilha, pouco atualizado' },
      { id: 'd', score: 3, label: 'Conhecimento está "na cabeça" do lubrificador experiente' },
      { id: 'e', score: 4, label: 'Não há planejamento — é feito conforme a demanda aparece' },
    ],
  },
  {
    id: 'q5',
    block: 2,
    title: 'Como é registrada a execução de cada ponto lubrificado?',
    options: [
      { id: 'a', score: 0, label: 'App com foto, GPS, timestamp e assinatura digital' },
      { id: 'b', score: 1, label: 'Planilha digital preenchida no mesmo dia' },
      { id: 'c', score: 2, label: 'Checklist em papel, digitalizado depois' },
      { id: 'd', score: 3, label: 'Anotação manual no fim do turno' },
      { id: 'e', score: 4, label: 'Não há registro formal — confiamos no operador' },
    ],
  },
  {
    id: 'q6',
    block: 2,
    title: 'Com que frequência ocorrem lubrificações atrasadas ou esquecidas?',
    options: [
      { id: 'a', score: 0, label: 'Raramente — temos alertas e aderência acima de 95%' },
      { id: 'b', score: 1, label: 'Eventualmente, descobrimos em auditoria interna' },
      { id: 'c', score: 2, label: 'Com alguma frequência, mas corrigimos rapidamente' },
      { id: 'd', score: 3, label: 'Frequentemente, só percebemos depois do ocorrido' },
      { id: 'e', score: 4, label: 'Só descobrimos quando o equipamento falha' },
    ],
  },
  {
    id: 'q7',
    block: 2,
    title: 'Como é prevenida a contaminação cruzada entre lubrificantes?',
    options: [
      { id: 'a', score: 0, label: 'Sistema bloqueia execução se o lubrificante errado for usado' },
      { id: 'b', score: 1, label: 'Padronização visual rigorosa (cores, códigos, rótulos)' },
      { id: 'c', score: 2, label: 'Padronização visual parcial, depende do operador' },
      { id: 'd', score: 3, label: 'Confiamos no treinamento do operador' },
      { id: 'e', score: 4, label: 'Já tivemos casos de contaminação por troca errada' },
    ],
  },
]
