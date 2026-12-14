import { describe, expect, it, vi } from 'vitest'
import { fireAndForget } from '#shared/utils'

describe('fireAndForget', () => {
  it('não dispara excepction para promises resolvidas', () => {
    const promise = Promise.resolve('ok')
    expect(() => fireAndForget(promise)).not.toThrow()
  })

  it('engole as exceptions sem propagar o erro', async () => {
    const unhandled = vi.fn()
    process.on('unhandledRejection', unhandled)

    fireAndForget(Promise.reject(new Error('boom')))
    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(unhandled).not.toHaveBeenCalled()
    process.off('unhandledRejection', unhandled)
  })
})
