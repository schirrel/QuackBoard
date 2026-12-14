import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createError, defineEventHandler } from 'h3'
import { AuthorizationError } from '#shared/types/errors'

vi.mock('~~/server/services/search-history.service', () => ({
  SearchHistoryService: {
    create: vi.fn(),
    findByUserId: vi.fn(),
    delete: vi.fn()
  }
}))

const readBody = vi.fn()
const getRouterParam = vi.fn()

vi.stubGlobal('defineEventHandler', defineEventHandler)
vi.stubGlobal('createError', createError)
vi.stubGlobal('readBody', readBody)
vi.stubGlobal('getRouterParam', getRouterParam)
vi.stubGlobal('AuthorizationError', AuthorizationError)

const { SearchHistoryService } = await import('~~/server/services/search-history.service')
const { default: saveSearchHandler } = await import('#server/api/search/index.post')
const { default: listHistoryHandler } = await import('#server/api/search/history/index.get')
const { default: deleteHistoryHandler } = await import('#server/api/search/history/[id].delete')

const createEvent = () => ({ context: { user: 'u1' } }) as never

beforeEach(() => {
  vi.clearAllMocks()
})

describe('POST /api/search', () => {
  it('salva a busca com o usuário da sessão', async () => {
    const body = { query: 'nuxt' }
    const created = { _id: 'h1', ...body, userId: 'u1' }
    readBody.mockResolvedValue(body)
    vi.mocked(SearchHistoryService.create).mockResolvedValue(created)

    await expect(saveSearchHandler(createEvent())).resolves.toBe(created)
    expect(body).toMatchObject({ userId: 'u1' })
    expect(SearchHistoryService.create).toHaveBeenCalledWith(body)
  })

  it('retorna 500 quando o salvamento falha', async () => {
    readBody.mockResolvedValue({ query: 'nuxt' })
    vi.mocked(SearchHistoryService.create).mockRejectedValue(new Error('banco indisponível'))

    const result = await saveSearchHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500, statusMessage: 'banco indisponível' })
  })

  it('retorna 500 convertendo erros que não são Error em string', async () => {
    readBody.mockResolvedValue({ query: 'nuxt' })
    vi.mocked(SearchHistoryService.create).mockRejectedValue('erro estranho')

    const result = await saveSearchHandler(createEvent())

    expect(result).toMatchObject({ statusCode: 500, statusMessage: 'erro estranho' })
  })
})

describe('GET /api/search/history', () => {
  it('lista o histórico do usuário da sessão', async () => {
    const history = [{ _id: 'h1', query: 'nuxt' }]
    vi.mocked(SearchHistoryService.findByUserId).mockResolvedValue(history)

    await expect(listHistoryHandler(createEvent())).resolves.toBe(history)
    expect(SearchHistoryService.findByUserId).toHaveBeenCalledWith('u1')
  })

  it('retorna 404 quando o serviço falha', async () => {
    vi.mocked(SearchHistoryService.findByUserId).mockRejectedValue(new Error('falha ao listar'))

    const result = await listHistoryHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 404,
      message: 'Historico de pesquisa não encontrado'
    })
  })

  it('retorna 403 quando o usuário não tem permissão', async () => {
    vi.mocked(SearchHistoryService.findByUserId).mockRejectedValue(new AuthorizationError())

    const result = await listHistoryHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 403,
      statusMessage: 'Você não tem permissão para editar esse item'
    })
  })
})

describe('DELETE /api/search/history/:id', () => {
  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(deleteHistoryHandler(createEvent())).rejects.toMatchObject({
      statusCode: 404,
      statusMessage: 'Historico de pesquisa não encontrado'
    })
    expect(SearchHistoryService.delete).not.toHaveBeenCalled()
  })

  it('deleta o histórico do usuário', async () => {
    const ack = { deletedCount: 1 }
    getRouterParam.mockReturnValue('h1')
    vi.mocked(SearchHistoryService.delete).mockResolvedValue(ack)

    await expect(deleteHistoryHandler(createEvent())).resolves.toBe(ack)
    expect(SearchHistoryService.delete).toHaveBeenCalledWith('u1', 'h1')
  })

  it('retorna 403 quando o usuário não tem permissão', async () => {
    getRouterParam.mockReturnValue('h1')
    vi.mocked(SearchHistoryService.delete).mockRejectedValue(new AuthorizationError())

    const result = await deleteHistoryHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 403,
      statusMessage: 'Você não tem permissão para editar esse item'
    })
  })

  it('retorna 404 quando a exclusão falha', async () => {
    getRouterParam.mockReturnValue('h1')
    vi.mocked(SearchHistoryService.delete).mockRejectedValue(new Error('falha ao deletar'))

    const result = await deleteHistoryHandler(createEvent())

    expect(result).toMatchObject({
      statusCode: 404,
      message: 'Historico de pesquisa não encontrado'
    })
  })
})
