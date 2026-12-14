import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createError, defineEventHandler } from 'h3'
import { AuthorizationError } from '#shared/types/errors'

vi.mock('#server/services/project.service', () => ({
  ProjectService: {
    create: vi.fn(),
    list: vi.fn(),
    findById: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    uploadImage: vi.fn(),
    removeImage: vi.fn()
  }
}))
vi.mock('#server/services/favorite.service', () => ({
  FavoriteService: { listUserFavorites: vi.fn() }
}))

const readBody = vi.fn()
const getQuery = vi.fn()
const getRouterParam = vi.fn()
const readMultipartFormData = vi.fn()
const setResponseStatus = vi.fn()

vi.stubGlobal('defineEventHandler', defineEventHandler)
vi.stubGlobal('createError', createError)
vi.stubGlobal('readBody', readBody)
vi.stubGlobal('getQuery', getQuery)
vi.stubGlobal('getRouterParam', getRouterParam)
vi.stubGlobal('readMultipartFormData', readMultipartFormData)
vi.stubGlobal('setResponseStatus', setResponseStatus)
vi.stubGlobal('AuthorizationError', AuthorizationError)

const { ProjectService } = await import('#server/services/project.service')
const { FavoriteService } = await import('#server/services/favorite.service')
const { default: createProjectHandler } = await import('#server/api/project/index.post')
const { default: listProjectsHandler } = await import('#server/api/project/index.get')
const { default: getProjectHandler } = await import('#server/api/project/[id]/index.get')
const { default: updateProjectHandler } = await import('#server/api/project/[id]/index.put')
const { default: deleteProjectHandler } = await import('#server/api/project/[id]/index.delete')
const { default: uploadImageHandler } = await import('#server/api/project/[id]/image/index.post')
const { default: removeImageHandler } = await import('#server/api/project/[id]/image/index.delete')

const createEvent = () => ({ context: { user: 'u1' } }) as never

beforeEach(() => {
  vi.clearAllMocks()
})

describe('POST /api/project', () => {
  it('cria o projeto com o usuário da sessão e responde 201', async () => {
    const body = {
      name: 'Projeto Alpha',
      client: 'Cliente X',
      startDate: '2026-01-01',
      endDate: '2026-06-01'
    }
    const created = { _id: 'p1', ...body, userId: 'u1' }
    readBody.mockResolvedValue(body)
    vi.mocked(ProjectService.create).mockResolvedValue(created)
    const event = createEvent()

    const result = await createProjectHandler(event)

    expect(result).toEqual(created)
    expect(body).toMatchObject({ userId: 'u1' })
    expect(ProjectService.create).toHaveBeenCalledWith(body)
    expect(setResponseStatus).toHaveBeenCalledWith(event, 201)
  })

  it('retorna 500 com a mensagem quando a criação falha', async () => {
    readBody.mockResolvedValue({})
    vi.mocked(ProjectService.create).mockRejectedValue(new Error('validação falhou'))

    const result = await createProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500, statusMessage: 'validação falhou' })
  })

  it('retorna 500 convertendo erros que não são Error em string', async () => {
    readBody.mockResolvedValue({})
    vi.mocked(ProjectService.create).mockRejectedValue('erro estranho')

    const result = await createProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500, statusMessage: 'erro estranho' })
  })
})

describe('GET /api/project', () => {
  it('lista projetos com ordenação padrão name:asc', async () => {
    getQuery.mockReturnValue({})
    vi.mocked(ProjectService.list).mockResolvedValue([])

    await listProjectsHandler(createEvent())

    expect(ProjectService.list).toHaveBeenCalledWith({
      userId: 'u1',
      sortBy: 'name:asc',
      search: undefined
    })
  })

  it('lista apenas favoritos quando onlyFav é true', async () => {
    const favorites = [{ _id: 'p1', favorited: true }]
    getQuery.mockReturnValue({ onlyFav: 'true', sortBy: 'endDate:desc' })
    vi.mocked(FavoriteService.listUserFavorites).mockResolvedValue(favorites)

    const result = await listProjectsHandler(createEvent())

    expect(result).toBe(favorites)
    expect(FavoriteService.listUserFavorites).toHaveBeenCalledWith({
      userId: 'u1',
      sortBy: 'endDate:desc'
    })
    expect(ProjectService.list).not.toHaveBeenCalled()
  })

  it('retorna 403 quando o usuário não tem permissão', async () => {
    getQuery.mockReturnValue({})
    vi.mocked(ProjectService.list).mockRejectedValue(new AuthorizationError())

    const result = await listProjectsHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 403,
      statusMessage: 'Você não tem permissão para editar esse item'
    })
  })

  it('retorna 404 para outros erros', async () => {
    getQuery.mockReturnValue({})
    vi.mocked(ProjectService.list).mockRejectedValue(new Error('boom'))

    const result = await listProjectsHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 404, message: 'Projeto não encontrado' })
  })
})

describe('GET /api/project/:id', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(getProjectHandler(createEvent())).rejects.toMatchObject({ statusCode: 404 })
    expect(ProjectService.findById).not.toHaveBeenCalled()
  })

  it('retorna o projeto do usuário', async () => {
    const project = { _id: 'p1', userId: 'u1', name: 'Projeto Alpha' }
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.findById).mockResolvedValue(project)

    await expect(getProjectHandler(createEvent())).resolves.toBe(project)
    expect(ProjectService.findById).toHaveBeenCalledWith('u1', 'p1')
  })

  it('retorna 403 quando o projeto é de outro usuário', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.findById).mockRejectedValue(new AuthorizationError())

    const result = await getProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 403 })
  })

  it('retorna 404 quando o serviço falha', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.findById).mockRejectedValue(new Error('boom'))

    const result = await getProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 404, message: 'Projeto não encontrado' })
  })

  it('dispara excepction 404 quando o projeto não existe', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.findById).mockResolvedValue(null)

    await expect(getProjectHandler(createEvent())).rejects.toMatchObject({
      statusCode: 404,
      message: 'Projeto não encontrado'
    })
  })
})

describe('PUT /api/project/:id', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(updateProjectHandler(createEvent())).rejects.toMatchObject({ statusCode: 404 })
    expect(readBody).not.toHaveBeenCalled()
  })

  it('dispara excepction 422 quando o id da rota difere do corpo', async () => {
    getRouterParam.mockReturnValue('p1')
    readBody.mockResolvedValue({ _id: 'p2' })

    await expect(updateProjectHandler(createEvent())).rejects.toMatchObject({
      statusCode: 422,
      statusMessage: 'Parametros de requisiçâo inválidos'
    })
    expect(ProjectService.update).not.toHaveBeenCalled()
  })

  it('atualiza o projeto do usuário', async () => {
    const body = { _id: 'p1', name: 'Atualizado' }
    const updated = { ...body, userId: 'u1' }
    getRouterParam.mockReturnValue('p1')
    readBody.mockResolvedValue(body)
    vi.mocked(ProjectService.update).mockResolvedValue(updated)

    await expect(updateProjectHandler(createEvent())).resolves.toBe(updated)
    expect(ProjectService.update).toHaveBeenCalledWith('u1', body)
  })

  it('retorna 403 quando o usuário não tem permissão', async () => {
    getRouterParam.mockReturnValue('p1')
    readBody.mockResolvedValue({ _id: 'p1' })
    vi.mocked(ProjectService.update).mockRejectedValue(new AuthorizationError())

    const result = await updateProjectHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 403,
      statusMessage: 'Você não tem permissão para editar esse item'
    })
  })

  it('retorna 500 para outros erros', async () => {
    getRouterParam.mockReturnValue('p1')
    readBody.mockResolvedValue({ _id: 'p1' })
    vi.mocked(ProjectService.update).mockRejectedValue(new Error('boom'))

    const result = await updateProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500 })
  })
})

describe('DELETE /api/project/:id', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(deleteProjectHandler(createEvent())).rejects.toMatchObject({ statusCode: 404 })
    expect(ProjectService.delete).not.toHaveBeenCalled()
  })

  it('deleta o projeto do usuário', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.delete).mockResolvedValue({ deletedCount: 1 })

    await deleteProjectHandler(createEvent())

    expect(ProjectService.delete).toHaveBeenCalledWith('u1', 'p1')
  })

  it('retorna 403 quando o usuário não tem permissão', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.delete).mockRejectedValue(new AuthorizationError())

    const result = await deleteProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 403 })
  })

  it('retorna 500 para outros erros', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.delete).mockRejectedValue(new Error('boom'))

    const result = await deleteProjectHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500 })
  })
})

describe('POST /api/project/:id/image', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(uploadImageHandler(createEvent())).rejects.toMatchObject({ statusCode: 404 })
    expect(readMultipartFormData).not.toHaveBeenCalled()
  })

  it('dispara excepction 400 quando nenhum arquivo é enviado', async () => {
    getRouterParam.mockReturnValue('p1')
    readMultipartFormData.mockResolvedValue(null)

    await expect(uploadImageHandler(createEvent())).rejects.toMatchObject({
      statusCode: 400,
      statusMessage: 'Nenhum arquivo enviado'
    })
    expect(ProjectService.uploadImage).not.toHaveBeenCalled()
  })

  it('faz o upload da imagem com o usuário da sessão', async () => {
    const formData = [{ type: 'image/png', filename: 'capa.png', data: new Uint8Array([1]) }]
    const updated = { _id: 'p1', image: 'https://cdn/capa.png' }
    getRouterParam.mockReturnValue('p1')
    readMultipartFormData.mockResolvedValue(formData)
    vi.mocked(ProjectService.uploadImage).mockResolvedValue(updated)

    await expect(uploadImageHandler(createEvent())).resolves.toBe(updated)
    expect(ProjectService.uploadImage).toHaveBeenCalledWith({ id: 'p1', userId: 'u1' }, formData)
  })
})

describe('DELETE /api/project/:id/image', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(removeImageHandler(createEvent())).rejects.toMatchObject({ statusCode: 404 })
    expect(ProjectService.removeImage).not.toHaveBeenCalled()
  })

  it('remove a imagem do projeto do usuário', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(ProjectService.removeImage).mockResolvedValue({ acknowledged: true })

    await removeImageHandler(createEvent())

    expect(ProjectService.removeImage).toHaveBeenCalledWith('u1', 'p1')
  })
})
