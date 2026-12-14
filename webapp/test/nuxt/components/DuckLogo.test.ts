import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DuckLogo from '~/components/DuckLogo.vue'

describe('DuckLogo', () => {
  it('renderiza o svg do logo', async () => {
    const wrapper = await mountSuspended(DuckLogo)
    expect(wrapper.find('svg').exists()).toBe(true)
  })

  it('possui aria-label com o titulo do projeto', async () => {
    const wrapper = await mountSuspended(DuckLogo)
    expect(wrapper.attributes('aria-label')).toContain('Gerenciador de Projetos')
  })
})
