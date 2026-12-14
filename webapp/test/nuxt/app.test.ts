import { beforeEach, describe, expect, it } from 'vitest'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import App from '~/app.vue'

registerEndpoint('/api/project', () => [])

describe('app.vue', () => {
  beforeEach(() => {
    localStorage.clear()
    refreshNuxtData()
  })

  it('inicializa e persiste o identificador de usuário ao montar', async () => {
    await mountSuspended(App)

    expect(localStorage.getItem('session')).toBeTruthy()
  })
})
