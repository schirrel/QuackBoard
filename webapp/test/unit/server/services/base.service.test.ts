import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BaseService } from '#server/services/base.service'
import { AuthorizationError } from '#shared/types/errors'
import type { BaseModel } from '#shared/types'

interface TestModel extends BaseModel {
  name?: string
}

const repository = {
  findByUserId: vi.fn(),
  findById: vi.fn(),
  findByUserAndId: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
  create: vi.fn()
}

const service = new BaseService<string, TestModel>(repository as never)

describe('BaseService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('delega a busca por usuário ao repositório', async () => {
    const items = [{ _id: 'p1', userId: 'u1' }]
    repository.findByUserId.mockResolvedValue(items)

    await expect(service.findByUserId('u1')).resolves.toBe(items)
    expect(repository.findByUserId).toHaveBeenCalledWith('u1')
  })

  it('busca por id quando o registro pertence ao usuário', async () => {
    const item = { _id: 'p1', userId: 'u1' }
    repository.findByUserAndId.mockResolvedValue(item)
    repository.findById.mockResolvedValue(item)

    await expect(service.findById('u1', 'p1')).resolves.toBe(item)
    expect(repository.findByUserAndId).toHaveBeenCalledWith('u1', 'p1')
    expect(repository.findById).toHaveBeenCalledWith('p1')
  })

  it('dispara excepction AuthorizationError ao buscar registro de outro usuário', async () => {
    repository.findByUserAndId.mockResolvedValue(null)

    await expect(service.findById('u2', 'p1')).rejects.toBeInstanceOf(AuthorizationError)
    expect(repository.findById).not.toHaveBeenCalled()
  })

  it('busca por usuário e id sem verificação extra', async () => {
    const item = { _id: 'p1', userId: 'u1' }
    repository.findByUserAndId.mockResolvedValue(item)

    await expect(service.findByUserAndId('u1', 'p1')).resolves.toBe(item)
  })

  it('atualiza fixando o userId do usuário autenticado', async () => {
    const updated = { acknowledged: true }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.update.mockResolvedValue(updated)

    const result = await service.update('u1', { _id: 'p1', name: 'Novo nome' })

    expect(result).toBe(updated)
    expect(repository.update).toHaveBeenCalledWith('p1', {
      _id: 'p1',
      name: 'Novo nome',
      userId: 'u1'
    })
  })

  it('não atualiza quando o usuário não tem permissão', async () => {
    repository.findByUserAndId.mockResolvedValue(null)

    await expect(service.update('u2', { _id: 'p1', name: 'X' })).rejects.toBeInstanceOf(
      AuthorizationError
    )
    expect(repository.update).not.toHaveBeenCalled()
  })

  it('deleta quando o usuário tem permissão', async () => {
    const ack = { deletedCount: 1 }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.delete.mockResolvedValue(ack)

    await expect(service.delete('u1', 'p1')).resolves.toBe(ack)
    expect(repository.delete).toHaveBeenCalledWith('p1')
  })

  it('dispara excepction AuthorizationError ao deletar registro de outro usuário', async () => {
    repository.findByUserAndId.mockResolvedValue(null)

    await expect(service.delete('u2', 'p1')).rejects.toBeInstanceOf(AuthorizationError)
    expect(repository.delete).not.toHaveBeenCalled()
  })

  it('delega a criação ao repositório', async () => {
    const created = { _id: 'p1', userId: 'u1' }
    repository.create.mockResolvedValue(created)

    await expect(service.create({ name: 'Projeto' })).resolves.toBe(created)
    expect(repository.create).toHaveBeenCalledWith({ name: 'Projeto' })
  })

  it('checkPermission dispara excepction AuthorizationError quando o registro não existe', async () => {
    repository.findByUserAndId.mockResolvedValue(undefined)

    await expect(service.checkPermission('u1', 'p1')).rejects.toBeInstanceOf(AuthorizationError)
  })
})
