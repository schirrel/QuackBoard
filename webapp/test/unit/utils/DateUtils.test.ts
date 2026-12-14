import { describe, expect, it } from 'vitest'
import DateUtils from '~/utils/DateUtils'

describe('DateUtils', () => {
  describe('parseDate', () => {
    it('retorna Date para string ISO de 10 caracteres que vem do Calendar do NuxtUI date picker', () => {
      expect(DateUtils.parseDate('2026-01-01')).toBeInstanceOf(Date)
    })

    it('retorna undefined para string fora do formato esperado', () => {
      expect(DateUtils.parseDate('2026-01-01T12:00:00')).toBeUndefined()
    })
  })

  describe('dateFormatter', () => {
    it('formata uma string ISO em pt-BR', () => {
      expect(DateUtils.dateFormatter('2026-01-01')).toBe('01 de janeiro de 2026')
    })

    it('formata um objeto Date em pt-BR', () => {
      expect(DateUtils.dateFormatter(new Date('2026-02-02'))).toContain('fevereiro de 2026')
    })
  })
})
