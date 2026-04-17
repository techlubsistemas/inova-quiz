export type OptionId = 'a' | 'b' | 'c' | 'd' | 'e'
export type Score = 0 | 1 | 2 | 3 | 4
export type BlockId = 1 | 2 | 3 | 4 | 5 | 6 | 7

export interface Option {
  id: OptionId
  label: string
  score: Score
}

export interface Question {
  id: string
  block: BlockId
  title: string
  options: Option[]
}

export interface Block {
  id: BlockId
  name: string
  shortName: string
}

export type Answers = Record<string, OptionId>
