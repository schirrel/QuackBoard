import { describe, expect, it, vi } from 'vitest'

const sort = vi.fn()
const limit = vi.fn(() => ({ sort }))
const find = vi.fn(() => ({ limit }))

vi.stubGlobal('SearchHistorySchemaModel', { find })

const { SearchHistoryRepository } = await import('#server/repository/search-history.repository')

describe('SearchHistoryRepository', () => {
  it('busca as 5 pesquisas mais recentes do usuário', async () => {
    await SearchHistoryRepository.findByUserId('u1')

    expect(find).toHaveBeenCalledWith({ userId: 'u1' })
    expect(limit).toHaveBeenCalledWith(5)
    expect(sort).toHaveBeenCalledWith('-updatedAt')
  })
})
