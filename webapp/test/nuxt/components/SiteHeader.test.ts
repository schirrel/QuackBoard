import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteSearch from '~/components/SiteSearch.vue'
import DuckLogo from '~/components/DuckLogo.vue'

describe('SiteHeader', () => {
  it('renderiza o título e o logo do projeto', async () => {
    const wrapper = await mountSuspended(SiteHeader)
    expect(wrapper.text()).toContain('Gerenciador de Projetos')
    expect(wrapper.findComponent(DuckLogo).exists()).toBe(true)
  })

  it('renderiza a busca do site', async () => {
    const wrapper = await mountSuspended(SiteHeader)
    expect(wrapper.findComponent(SiteSearch).exists()).toBe(true)
  })
})
