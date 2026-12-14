import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import SiteSearch from '~/components/SiteSearch.vue'

const fetchMock = mockNuxtImport('$fetch', () => vi.fn())
const navigateToMock = mockNuxtImport('navigateTo', () => vi.fn().mockResolvedValue(true))
mockNuxtImport('useToast', () => () => ({ add: vi.fn() }))
mockNuxtImport('useHighlight', () => () => ({ clear: vi.fn(), highlight: vi.fn() }))

let routeState = { path: '/', query: {} as Record<string, string> }
mockNuxtImport('useRoute', () => () => routeState)

describe('SiteSearch', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    fetchMock.mockResolvedValue([])
    navigateToMock.mockClear()
    routeState = { path: '/', query: {} }
  })

  it('inicia fechado sem o campo de texto ', async () => {
    const wrapper = await mountSuspended(SiteSearch)

    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.find('[data-testid="button-search"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="input-search"]').exists()).toBe(false)
  })

  it('abre a busca quando o botão é clicado', async () => {
    const wrapper = await mountSuspended(SiteSearch)
    const button = wrapper.find('[data-testid="button-search"]')

    await button.trigger('click')
    await nextTick()

    const input = wrapper.find('input')
    expect(input.exists()).toBe(true)
  })

  it('navega para a página de busca ao enviar o formulário', async () => {
    routeState = { path: '/busca', query: { termo: 'alpha' } }
    const wrapper = await mountSuspended(SiteSearch)

    await wrapper.find('form').trigger('submit')

    await vi.waitFor(() => {
      expect(navigateToMock).toHaveBeenCalledWith('/busca?termo=alpha')
    })
  })
})
