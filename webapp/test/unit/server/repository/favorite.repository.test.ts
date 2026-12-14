import { beforeEach, describe, expect, it, vi } from 'vitest'
import mongoose from 'mongoose'
import { FavoriteSchemaModel } from '#server/models/favorites.schema'
import { FavoriteRepository } from '#server/repository/favorite.repository'

vi.mock('#server/models/favorites.schema', () => ({
  FavoriteSchemaModel: { aggregate: vi.fn(), findOne: vi.fn() }
}))

const schema = vi.mocked(FavoriteSchemaModel)

describe('FavoriteRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('agrega os projetos favoritados pelo usuário', async () => {
    schema.aggregate.mockResolvedValue([])

    await FavoriteRepository.findByUserId('u1', { 'projectData.startDate': -1 })

    const pipeline = schema.aggregate.mock.calls[0][0]
    expect(pipeline[0]).toEqual({ $match: { userId: 'u1' } })
    expect(pipeline[1]).toEqual({
      $lookup: {
        from: 'projects_collection',
        localField: 'projectId',
        foreignField: '_id',
        as: 'projectData'
      }
    })
    expect(pipeline[2]).toEqual({ $unwind: '$projectData' })
    expect(pipeline[3]).toEqual({ $sort: { 'projectData.startDate': -1 } })
    expect(pipeline[4].$project).toMatchObject({
      _id: '$projectData._id',
      name: '$projectData.name',
      favorited: { $literal: true },
      favoritedAt: '$createdAt'
    })
  })

  it('busca favorito por usuário e projeto convertendo o id para ObjectId', async () => {
    const favorite = { _id: 'f1', userId: 'u1' }
    schema.findOne.mockResolvedValue(favorite)

    const result = await FavoriteRepository.findByUserAndProject('u1', '507f1f77bcf86cd799439011')

    expect(result).toBe(favorite)
    const filter = schema.findOne.mock.calls[0][0]
    expect(filter.userId).toBe('u1')
    expect(filter.projectId).toBeInstanceOf(mongoose.Types.ObjectId)
    expect(filter.projectId.toString()).toBe('507f1f77bcf86cd799439011')
  })
})
