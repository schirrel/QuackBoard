import { describe, expect, it } from 'vitest'
import { useDeleteDialog } from '~/composables/useDeleteDialog'

describe('useDeleteDialog', () => {
  it('retorna uma Promise representando a confirmação', () => {
    const confirm = useDeleteDialog()
    const result = confirm({ title: 'Remover projeto', description: 'Tem certeza?' })

    expect(result).toBeInstanceOf(Promise)
  })
})
