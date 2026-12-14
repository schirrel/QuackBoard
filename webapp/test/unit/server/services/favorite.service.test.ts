import { beforeEach, describe, expect, it, vi } from 'vitest'
import { FavoriteRepository } from '#server/repository/favorite.repository'
import { FavoriteService } from '#server/services/favorite.service'

vi.mock('#server/repository/favorite.repository', () => ({
  FavoriteRepository: {
    findByUserId: vi.fn(),
    findByUserAndProject: vi.fn(),
    create: vi.fn(),
    delete: vi.fn()
  }
}))

const repository = vi.mocked(FavoriteRepository)

describe('FavoriteService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lista favoritos usando a ordenação convertida pelo SortUtils', async () => {
    const favorites = [{ _id: 'p1', favorited: true }]
    repository.findByUserId.mockResolvedValue(favorites)

    const result = await FavoriteService.listUserFavorites({ userId: 'u1', sortBy: 'endDate:desc' })

    expect(result).toBe(favorites)
    expect(repository.findByUserId).toHaveBeenCalledWith('u1', { 'projectData.endDate': -1 })
  })

  it('adiciona aos favoritos quando ainda não existe', async () => {
    repository.findByUserAndProject.mockResolvedValue(null)
    repository.create.mockResolvedValue({ _id: 'f1' })

    const result = await FavoriteService.toggleFavorite('u1', 'p1')

    expect(repository.findByUserAndProject).toHaveBeenCalledWith('u1', 'p1')
    expect(repository.create).toHaveBeenCalledWith({ userId: 'u1', projectId: 'p1' })
    expect(result).toEqual({
      success: true,
      isFavorite: true,
      message: 'Adicionado aos favoritos'
    })
  })

  it('remove dos favoritos quando já existe', async () => {
    repository.findByUserAndProject.mockResolvedValue({ _id: { toString: () => 'f1' } })
    repository.delete.mockResolvedValue({ deletedCount: 1 })

    const result = await FavoriteService.toggleFavorite('u1', 'p1')

    expect(repository.delete).toHaveBeenCalledWith('f1')
    expect(repository.create).not.toHaveBeenCalled()
    expect(result).toEqual({
      success: true,
      isFavorite: false,
      message: 'Removido dos favoritos'
    })
  })
})
