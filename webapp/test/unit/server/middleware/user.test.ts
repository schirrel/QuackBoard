import { describe, expect, it, vi } from 'vitest'
import { createError, defineEventHandler } from 'h3'

const getCookie = vi.fn()

vi.stubGlobal('defineEventHandler', defineEventHandler)
vi.stubGlobal('createError', createError)
vi.stubGlobal('getCookie', getCookie)

const { default: userMiddleware } = await import('#server/middleware/user')

const createEvent = (path: string) => ({ path, context: {} as Record<string, unknown> })

describe('middleware/user', () => {
  it('libera caminhos fora da api sem ler o cookie', () => {
    getCookie.mockReturnValue(undefined)
    const event = createEvent('/projetos')

    expect(userMiddleware(event as never)).toBeUndefined()
    expect(getCookie).not.toHaveBeenCalled()
    expect(event.context).not.toHaveProperty('user')
  })

  it('bloqueia com 401 quando não há cookie de sessão', () => {
    getCookie.mockReturnValue(undefined)
    const event = createEvent('/api/project')

    expect(() => userMiddleware(event as never)).toThrow(
      expect.objectContaining({ statusCode: 401, statusMessage: 'Unauthorized' })
    )
  })

  it('coloca o usuário da sessão no contexto da requisição', () => {
    getCookie.mockReturnValue('u1')
    const event = createEvent('/api/project')

    userMiddleware(event as never)

    expect(getCookie).toHaveBeenCalledWith(event, 'session')
    expect(event.context.user).toBe('u1')
  })
})
