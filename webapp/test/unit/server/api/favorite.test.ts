import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createError, defineEventHandler } from 'h3'

vi.mock('#server/services/favorite.service', () => ({
  FavoriteService: { toggleFavorite: vi.fn() }
}))

const getRouterParam = vi.fn()

vi.stubGlobal('defineEventHandler', defineEventHandler)
vi.stubGlobal('createError', createError)
vi.stubGlobal('getRouterParam', getRouterParam)

const { FavoriteService } = await import('#server/services/favorite.service')
const { default: toggleFavoriteHandler } = await import('#server/api/favorite/[id].post')

const createEvent = () => ({ context: { user: 'u1' } }) as never

describe('POST /api/favorite/:id', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('dispara excepction 404 quando o id está ausente', async () => {
    getRouterParam.mockReturnValue(undefined)

    await expect(toggleFavoriteHandler(createEvent())).rejects.toMatchObject({
      statusCode: 404,
      statusMessage: 'Projeto não encontrado'
    })
    expect(FavoriteService.toggleFavorite).not.toHaveBeenCalled()
  })

  it('alterna o favorito do usuário no projeto', async () => {
    const toggleResult = { success: true, isFavorite: true, message: 'Adicionado aos favoritos' }
    getRouterParam.mockReturnValue('p1')
    vi.mocked(FavoriteService.toggleFavorite).mockResolvedValue(toggleResult)

    await expect(toggleFavoriteHandler(createEvent())).resolves.toBe(toggleResult)
    expect(FavoriteService.toggleFavorite).toHaveBeenCalledWith('u1', 'p1')
  })

  it('retorna 500 quando o serviço dispara um erro', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(FavoriteService.toggleFavorite).mockImplementation(() => {
      throw new Error('falha ao favoritar')
    })

    await expect(toggleFavoriteHandler(createEvent())).resolves.toMatchObject({
      statusCode: 500,
      statusMessage: 'falha ao favoritar'
    })
  })

  it('retorna 500 convertendo erros que não são Error em string', async () => {
    getRouterParam.mockReturnValue('p1')
    vi.mocked(FavoriteService.toggleFavorite).mockImplementation(() => {
      throw 'erro estranho'
    })

    await expect(toggleFavoriteHandler(createEvent())).resolves.toMatchObject({
      statusCode: 500,
      statusMessage: 'erro estranho'
    })
  })
})
