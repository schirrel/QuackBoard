import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createError } from 'h3'
import { ProjectRepository } from '#server/repository/project.repository'
import { removeFile, uploadFile } from '#server/services/storage.service'
import { ProjectService } from '#server/services/project.service'
import { AuthorizationError } from '#shared/types/errors'

vi.mock('#server/repository/project.repository', () => ({
  ProjectRepository: {
    list: vi.fn(),
    setImage: vi.fn(),
    removeImage: vi.fn(),
    findByUserId: vi.fn(),
    findById: vi.fn(),
    findByUserAndId: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    create: vi.fn()
  }
}))
vi.mock('#server/services/storage.service', () => ({
  uploadFile: vi.fn(),
  removeFile: vi.fn()
}))

const pending: Promise<unknown>[] = []
vi.stubGlobal('fireAndForget', (promise: Promise<unknown>) => {
  promise.catch(() => {})
  pending.push(promise)
})
vi.stubGlobal('createError', createError)

const repository = vi.mocked(ProjectRepository)

const flushPending = async () => {
  while (pending.length) {
    await Promise.allSettled(pending.splice(0))
  }
}

describe('ProjectService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    pending.length = 0
  })

  it('delega a listagem ao repositório', async () => {
    const projects = [{ _id: 'p1' }]
    repository.list.mockResolvedValue(projects)

    const params = { userId: 'u1', sortBy: 'name:asc' }
    await expect(ProjectService.list(params)).resolves.toBe(projects)
    expect(repository.list).toHaveBeenCalledWith(params)
  })

  it('atualiza sem agendar remoção de imagem quando uma nova é enviada', async () => {
    const updated = { acknowledged: true }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.update.mockResolvedValue(updated)

    const result = await ProjectService.update('u1', { _id: 'p1', name: 'Novo', image: 'img.png' })

    expect(result).toBe(updated)
    expect(pending).toHaveLength(0)
    expect(repository.removeImage).not.toHaveBeenCalled()
    expect(repository.update).toHaveBeenCalledWith(
      'p1',
      expect.objectContaining({ name: 'Novo', userId: 'u1' })
    )
  })

  it('remove a imagem do projeto e do storage ao atualizar sem imagem', async () => {
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1', image: 'old.png' })
    repository.update.mockResolvedValue({ acknowledged: true })
    repository.removeImage.mockResolvedValue({ acknowledged: true })
    removeFile.mockResolvedValue(undefined)

    await ProjectService.update('u1', { _id: 'p1', name: 'Novo' })
    await flushPending()

    expect(repository.removeImage).toHaveBeenCalledWith('p1')
    expect(removeFile).toHaveBeenCalledWith('old.png')
  })

  it('dispara excepction AuthorizationError ao atualizar projeto de outro usuário', async () => {
    repository.findByUserAndId.mockResolvedValue(null)

    await expect(ProjectService.update('u2', { _id: 'p1', image: 'x' })).rejects.toBeInstanceOf(
      AuthorizationError
    )
    expect(repository.update).not.toHaveBeenCalled()
  })

  it('deleta o projeto e remove a imagem do storage em segundo plano', async () => {
    const ack = { deletedCount: 1 }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1', image: 'old.png' })
    repository.delete.mockResolvedValue(ack)
    removeFile.mockResolvedValue(undefined)

    await expect(ProjectService.delete('u1', 'p1')).resolves.toBe(ack)
    await flushPending()

    expect(repository.delete).toHaveBeenCalledWith('p1')
    expect(removeFile).toHaveBeenCalledWith('old.png')
  })

  it('não chama o storage ao deletar projeto sem imagem', async () => {
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.delete.mockResolvedValue({ deletedCount: 1 })

    await ProjectService.delete('u1', 'p1')
    await flushPending()

    expect(removeFile).not.toHaveBeenCalled()
  })

  it('remove a imagem sem apagar o projeto', async () => {
    const ack = { acknowledged: true }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1', image: 'old.png' })
    repository.removeImage.mockResolvedValue(ack)
    removeFile.mockResolvedValue(undefined)

    await expect(ProjectService.removeImage('u1', 'p1')).resolves.toBe(ack)
    await flushPending()

    expect(repository.removeImage).toHaveBeenCalledWith('p1')
    expect(removeFile).toHaveBeenCalledWith('old.png')
  })

  it('dispara excepction AuthorizationError ao remover imagem de projeto de outro usuário', async () => {
    repository.findByUserAndId.mockResolvedValue(null)

    await expect(ProjectService.removeImage('u2', 'p1')).rejects.toBeInstanceOf(AuthorizationError)
    expect(repository.removeImage).not.toHaveBeenCalled()
  })

  it('delega a definição da url da imagem', async () => {
    const updated = { _id: 'p1', image: 'https://cdn/img.png' }
    repository.setImage.mockResolvedValue(updated)

    await expect(ProjectService.setImage('p1', 'https://cdn/img.png')).resolves.toBe(updated)
    expect(repository.setImage).toHaveBeenCalledWith('p1', 'https://cdn/img.png')
  })

  it('rejeita upload quando nenhuma parte é de imagem', async () => {
    const formData = [{ type: 'text/plain', data: new Uint8Array([1]) }]

    await expect(
      ProjectService.uploadImage({ id: 'p1', userId: 'u1' }, formData as never)
    ).rejects.toMatchObject({
      statusCode: 400,
      statusMessage: 'Nenhum arquivo de imagem enviado'
    })
    expect(uploadFile).not.toHaveBeenCalled()
  })

  it('faz upload da imagem e salva a url no projeto', async () => {
    const updatedProject = { _id: 'p1', image: 'https://cdn/new.jpg' }
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    vi.mocked(uploadFile).mockResolvedValue('https://cdn/new.jpg')
    repository.setImage.mockResolvedValue(updatedProject)

    const formData = [
      { type: 'application/pdf', filename: 'doc.pdf', data: new Uint8Array([0]) },
      { type: 'image/jpeg', filename: 'capa.jpg', data: new Uint8Array([1, 2, 3]) }
    ]
    const result = await ProjectService.uploadImage({ id: 'p1', userId: 'u1' }, formData as never)
    await flushPending()

    expect(result).toBe(updatedProject)
    const [meta, file] = vi.mocked(uploadFile).mock.calls[0]
    expect(meta).toEqual({ id: 'p1', userId: 'u1' })
    expect(file).toBeInstanceOf(File)
    expect(file.name).toMatch(/^p1\d+\.\.jpg$/)
    expect(file.type).toBe('image/jpeg')
    expect(repository.setImage).toHaveBeenCalledWith('p1', 'https://cdn/new.jpg')
  })

  it('usa arquivo.png como nome padrão quando a imagem não tem filename', async () => {
    repository.findByUserAndId.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    repository.findById.mockResolvedValue({ _id: 'p1', userId: 'u1' })
    vi.mocked(uploadFile).mockResolvedValue('https://cdn/new.png')
    repository.setImage.mockResolvedValue({ _id: 'p1' })

    const formData = [{ type: 'image/png', data: new Uint8Array([1]) }]
    await ProjectService.uploadImage({ id: 'p1', userId: 'u1' }, formData as never)
    await flushPending()

    const [, file] = vi.mocked(uploadFile).mock.calls[0]
    expect(file.name).toMatch(/^p1\d+\.\.png$/)
  })
})
