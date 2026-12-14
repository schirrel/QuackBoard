import * as z from 'zod'

const dateValidation = (val?: unknown) => {
  if (typeof val !== 'string' || !val) {
    return false
  }
  const parsedDate = new Date(`${val}T23:59:59.000Z`)
  return Number.isNaN(parsedDate.getTime()) ? false : parsedDate
}

export interface ProjectStateForm {
  name: string
  client: string
  dateRange: {
    start: string
    end: string
  }
  image?: string
}

export const ProjectZodSchema = z.object({
  name: z.string('Por favor, digite ao menos duas palavras').refine(
    (val) => {
      if (!val || val.trim() === '') return true
      const words = val
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0)
      return words.length >= 2
    },
    {
      message: 'Por favor, digite ao menos duas palavras'
    }
  ),
  client: z.string('Por favor, digite ao menos uma palavra'),
  dateRange: z
    .custom<{
      start: string
      end: string
    }>()
    .superRefine((val, ctx) => {
      const isValidStart = val?.start && dateValidation(val?.start)
      const isValidEnd = val?.end && dateValidation(val?.end)
      if (!isValidStart) {
        ctx.addIssue({
          code: 'custom',
          path: ['startDate'],
          message: 'Selecione uma data válida',
          input: val
        })
      }
      if (!isValidEnd) {
        ctx.addIssue({
          code: 'custom',
          path: ['endDate'],
          message: 'Selecione uma data válida',
          input: val
        })
      }
      if (isValidStart && isValidEnd) {
        const startDate = new Date(`${val.start}T23:59:59.000Z`)
        const endDate = new Date(`${val.end}T23:59:59.000Z`)
        const isInvalidRange = startDate.getTime() > endDate.getTime()
        if (isInvalidRange) {
          ctx.addIssue({
            code: 'custom',
            path: ['endDate'],
            message: 'Data Final inválida: anterior a Data de Início',
            input: val
          })
        }
      }
    })
})

export type ProjectFormSchema = z.output<typeof ProjectZodSchema>
