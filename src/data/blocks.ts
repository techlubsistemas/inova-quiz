import type { Block, BlockId } from '@/types/quiz'

export const blocks: Block[] = [
  { id: 1, name: 'Contexto e porte da operação', shortName: 'Contexto' },
  { id: 2, name: 'Processo atual de lubrificação', shortName: 'Processo' },
  { id: 3, name: 'Falhas, paradas e custos diretos', shortName: 'Falhas & custos' },
  { id: 4, name: 'Consumo e estoque de lubrificantes', shortName: 'Consumo & estoque' },
  { id: 5, name: 'Pessoas e conhecimento', shortName: 'Pessoas' },
  { id: 6, name: 'Gestão, indicadores e auditoria', shortName: 'Gestão' },
  { id: 7, name: 'Sistemas e prioridades', shortName: 'Sistemas' },
]

const byId = new Map<BlockId, Block>(blocks.map((b) => [b.id, b]))

export const getBlock = (id: BlockId) => {
  const block = byId.get(id)
  if (!block) throw new Error(`Block ${id} not found`)
  return block
}
