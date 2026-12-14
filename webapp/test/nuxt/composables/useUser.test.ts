import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { useUser } from '~/composables/useUser'

describe('useUser', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initialize gera um id persistido e não o sobrescreve em chamadas seguintes', async () => {
    const { userId, initialize } = useUser()

    initialize()
    await nextTick()
    const firstId = userId.value
    expect(firstId).toBeTruthy()
    expect(localStorage.getItem('session')).toBe(firstId)

    initialize()
    await nextTick()
    expect(userId.value).toBe(firstId)
  })

  it('clearUserId remove o id e permite gerar um novo', async () => {
    const { userId, initialize, clearUserId } = useUser()

    initialize()
    await nextTick()
    const firstId = userId.value

    clearUserId()
    await nextTick()
    expect(userId.value).toBeNull()
    expect(localStorage.getItem('session')).toBeNull()

    initialize()
    await nextTick()
    expect(userId.value).toBeTruthy()
    expect(userId.value).not.toBe(firstId)
  })
})
