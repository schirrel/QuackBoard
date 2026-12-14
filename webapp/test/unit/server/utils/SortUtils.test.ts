import { describe, expect, it } from 'vitest'
import { SortUtils } from '#server/utils/SortUtils'

describe('SortUtils', () => {
  describe('parseSortString', () => {
    it('converte campo conhecido com ordem asc', () => {
      expect(SortUtils.parseSortString('name:asc')).toEqual({ 'projectData.name': 1 })
    })

    it('converte ordem desc para -1', () => {
      expect(SortUtils.parseSortString('startDate:desc')).toEqual({ 'projectData.startDate': -1 })
    })

    it('converte endDate com ordem asc', () => {
      expect(SortUtils.parseSortString('endDate:asc')).toEqual({ 'projectData.endDate': 1 })
    })

    it('usa name asc como padrão para campo desconhecido', () => {
      expect(SortUtils.parseSortString('client:asc')).toEqual({ 'projectData.name': 1 })
    })

    it('usa ordem asc como padrão quando a ordem é inválida', () => {
      expect(SortUtils.parseSortString('name:descending')).toEqual({ 'projectData.name': 1 })
    })

    it('usa o padrão quando o sortBy é uma string inválida', () => {
      expect(SortUtils.parseSortString('')).toEqual({ 'projectData.name': 1 })
    })

    it('usa o campo válido mesmo sem ordem', () => {
      expect(SortUtils.parseSortString('endDate')).toEqual({ 'projectData.endDate': 1 })
    })
  })
})
