import { z } from 'zod'
import { phoneDigits } from '@/lib/mask'

export const EQUIPAMENTOS_OPTIONS = [
  { value: 'ate-100', label: 'Até 100' },
  { value: '100-500', label: '100 a 500' },
  { value: '500-2000', label: '500 a 2.000' },
  { value: 'mais-2000', label: 'Mais de 2.000' },
  { value: 'nao-sei', label: 'Não sei dizer' },
] as const

export const leadSchema = z.object({
  nome: z.string().trim().min(2, { message: 'Informe seu nome completo' }),
  empresa: z.string().trim().min(2, { message: 'Informe o nome da empresa' }),
  cargo: z.string().trim().min(2, { message: 'Informe seu cargo' }),
  email: z.string().trim().email({ message: 'E-mail inválido' }),
  telefone: z
    .string()
    .refine((v) => phoneDigits(v).length >= 10, { message: 'Telefone inválido' }),
  equipamentos: z.string().optional(),
  aceite: z.boolean().refine((v) => v === true, {
    message: 'É necessário aceitar para prosseguir',
  }),
})

export type Lead = z.infer<typeof leadSchema>
