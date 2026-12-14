import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TextHeading from '~/components/TextHeading.vue'

describe('TextHeading', () => {
  it('renderiza o conteúdo do slot padrão', async () => {
    const wrapper = await mountSuspended(TextHeading, {
      props: { level: 2 },
      slots: { default: 'Meu título' }
    })
    expect(wrapper.text()).toContain('Meu título')
  })

  it('aplica a classe heading de acordo com o nível', async () => {
    const wrapper = await mountSuspended(TextHeading, { props: { level: 3 } })
    expect(wrapper.classes()).toContain('heading-3')
  })
})
