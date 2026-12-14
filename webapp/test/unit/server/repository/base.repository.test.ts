import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BaseRepository } from '#server/repository/base.repository'
import type { BaseModel } from '#shared/types'

interface TestModel extends BaseModel {
  name?: string
}

const save = vi.fn()
const modelCtor = vi.fn(function (data: Record<string, unknown>) {
  return { ...data, save }
})
const model = Object.assign(modelCtor, {
  find: vi.fn(),
  findById: vi.fn(),
  findOne: vi.fn(),
  updateOne: vi.fn(),
  deleteOne: vi.fn()
})

const repository = new BaseRepository<string, TestModel>(model as never)

describe('BaseRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('busca registros do usuário aplicando ordenação', async () => {
    const sort = vi.fn()
    model.find.mockReturnValue({ sort })
    const docs = [{ _id: 'p1', userId: 'u1' }]
    sort.mockResolvedValue(docs)

    const result = await repository.findByUserId('u1', { name: 1 })

    expect(model.find).toHaveBeenCalledWith({ userId: 'u1' })
    expect(sort).toHaveBeenCalledWith({ name: 1 })
    expect(result).toBe(docs)
  })

  it('busca por id', async () => {
    const doc = { _id: 'p1', userId: 'u1' }
    model.findById.mockResolvedValue(doc)

    await expect(repository.findById('p1')).resolves.toBe(doc)
    expect(model.findById).toHaveBeenCalledWith('p1')
  })

  it('cria um novo documento e salva', async () => {
    const created = { _id: 'p1', userId: 'u1', name: 'Projeto' }
    save.mockResolvedValue(created)

    const result = await repository.create({ name: 'Projeto' })

    expect(modelCtor).toHaveBeenCalledWith({ name: 'Projeto' })
    expect(save).toHaveBeenCalled()
    expect(result).toBe(created)
  })

  it('atualiza removendo o _id do payload', async () => {
    const ack = { acknowledged: true }
    model.updateOne.mockResolvedValue(ack)

    const result = await repository.update('p1', { _id: 'p1', name: 'Novo' })

    expect(model.updateOne).toHaveBeenCalledWith({ _id: 'p1' }, { $set: { name: 'Novo' } })
    expect(result).toBe(ack)
  })

  it('retorna o erro quando a atualização falha', async () => {
    const error = new Error('falha na atualização')
    model.updateOne.mockRejectedValue(error)

    await expect(repository.update('p1', { name: 'Novo' })).resolves.toBe(error)
  })

  it('deleta por id', async () => {
    const ack = { deletedCount: 1 }
    model.deleteOne.mockResolvedValue(ack)

    await expect(repository.delete('p1')).resolves.toBe(ack)
    expect(model.deleteOne).toHaveBeenCalledWith({ _id: 'p1' })
  })

  it('busca por usuário e id', async () => {
    const doc = { _id: 'p1', userId: 'u1' }
    model.findOne.mockResolvedValue(doc)

    await expect(repository.findByUserAndId('u1', 'p1')).resolves.toBe(doc)
    expect(model.findOne).toHaveBeenCalledWith({ userId: 'u1', _id: 'p1' })
  })
})
