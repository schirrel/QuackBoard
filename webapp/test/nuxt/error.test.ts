import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ErrorPage from '~/error.vue'

describe('error.vue', () => {
  it('renderiza o código e a mensagem do erro', async () => {
    const wrapper = await mountSuspended(ErrorPage, {
      props: {
        error: {
          url: '/rota-inexistente',
          statusCode: 404,
          statusMessage: 'Projeto não encontrado',
          statusText: 'Not Found',
          message: 'Não foi possível carregar o projeto'
        }
      }
    })

    expect(wrapper.text()).toContain('404')
    expect(wrapper.text()).toContain('Voltar')
  })
})
