import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ProjectSchema } from '#server/models/project.schema'
import { ProjectRepository } from '#server/repository/project.repository'

vi.mock('#server/models/project.schema', () => {
  const sort = vi.fn()
  const limit = vi.fn(() => ({ sort }))
  const find = vi.fn(() => ({ limit }))
  return { ProjectSchema: { find, limit, sort, aggregate: vi.fn(), updateOne: vi.fn() } }
})

const schema = vi.mocked(ProjectSchema)

describe('ProjectRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('busca os 5 projetos mais recentes do usuário', async () => {
    await ProjectRepository.findByUserId('u1')

    expect(schema.find).toHaveBeenCalledWith({ userId: 'u1' })
    expect(schema.limit).toHaveBeenCalledWith(5)
    expect(schema.sort).toHaveBeenCalledWith('-updatedAt')
  })

  it('agrega projetos com os favoritos do usuário e ordenação sem o prefixo projectData', async () => {
    schema.aggregate.mockResolvedValue([])

    await ProjectRepository.list({ userId: 'u1', sortBy: 'startDate:desc' })

    const pipeline = schema.aggregate.mock.calls[0][0]
    expect(pipeline[0]).toEqual({ $match: { userId: 'u1' } })
    expect(pipeline[1].$lookup).toMatchObject({
      from: 'favorites_collection',
      let: { projectId: '$_id' },
      as: 'favoriteData'
    })
    expect(pipeline[2]).toEqual({ $sort: { startDate: -1 } })
    expect(pipeline[3].$project).toMatchObject({
      _id: 1,
      name: 1,
      favoritedAt: { $arrayElemAt: ['$favoriteData.createdAt', 0] },
      favorited: { $gt: [{ $size: '$favoriteData' }, 0] }
    })
  })

  it('filtra por busca escapando caracteres especiais de regex', async () => {
    schema.aggregate.mockResolvedValue([])

    await ProjectRepository.list({ userId: 'u1', sortBy: 'name:asc', search: 'app(v1.0)*' })

    const pipeline = schema.aggregate.mock.calls[0][0]
    expect(pipeline[0]).toEqual({
      $match: { userId: 'u1', name: { $regex: 'app\\(v1\\.0\\)\\*', $options: 'i' } }
    })
  })

  it('define a imagem do projeto', async () => {
    const ack = { acknowledged: true }
    schema.updateOne.mockResolvedValue(ack)

    const result = await ProjectRepository.setImage('p1', 'https://cdn/img.png')

    expect(result).toBe(ack)
    expect(schema.updateOne).toHaveBeenCalledWith(
      { _id: 'p1' },
      { $set: { image: 'https://cdn/img.png' } }
    )
  })

  it('remove a imagem do projeto com $unset', async () => {
    schema.updateOne.mockResolvedValue({ acknowledged: true })

    await ProjectRepository.removeImage('p1')

    expect(schema.updateOne).toHaveBeenCalledWith({ _id: 'p1' }, { $unset: { image: '' } })
  })

  it('retorna o erro quando setImage falha', async () => {
    const error = new Error('falha ao salvar imagem')
    schema.updateOne.mockRejectedValue(error)

    await expect(ProjectRepository.setImage('p1', 'url')).resolves.toBe(error)
  })
})
