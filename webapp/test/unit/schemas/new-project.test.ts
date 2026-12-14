import { describe, expect, it } from 'vitest'
import { ProjectZodSchema } from '~/schemas/new-project'

const validDates = { start: '2026-01-01', end: '2026-02-01' }

function messages(result: ReturnType<typeof ProjectZodSchema.safeParse>) {
  return result.error?.issues.map((issue) => issue.message) ?? []
}

describe('ProjectZodSchema', () => {
  it('aceita dados válidos', () => {
    const result = ProjectZodSchema.safeParse({
      name: 'Projeto Alpha',
      client: 'Cliente X',
      dateRange: validDates
    })
    expect(result.success).toBe(true)
  })

  it('rejeita nome com uma única palavra', () => {
    const result = ProjectZodSchema.safeParse({
      name: 'Alpha',
      client: 'Cliente X',
      dateRange: validDates
    })
    expect(result.success).toBe(false)
    expect(messages(result).some((m) => m.includes('duas palavras'))).toBe(true)
  })

  it('rejeita cliente não-string', () => {
    const result = ProjectZodSchema.safeParse({
      name: 'Projeto Alpha',
      client: 123,
      dateRange: validDates
    })
    expect(result.success).toBe(false)
  })

  it('rejeita data de início vazia', () => {
    const result = ProjectZodSchema.safeParse({
      name: 'Projeto Alpha',
      client: 'Cliente X',
      dateRange: { start: '', end: '2026-02-01' }
    })
    expect(result.success).toBe(false)
    const startDateIssue = result.error?.issues.find((i) => i.path.includes('startDate'))
    expect(startDateIssue?.message).toContain('data válida')
  })

  it('rejeita data final anterior à data de início', () => {
    const result = ProjectZodSchema.safeParse({
      name: 'Projeto Alpha',
      client: 'Cliente X',
      dateRange: { start: '2026-05-01', end: '2026-01-01' }
    })
    expect(result.success).toBe(false)
    expect(messages(result).some((m) => m.includes('Data Final inválida'))).toBe(true)
  })
})
