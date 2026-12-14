import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNuxtImport, mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import BuscaPage from '~/pages/busca.vue'

const navigateToMock = mockNuxtImport('navigateTo', () => vi.fn())

let termo = ''
mockNuxtImport('useRoute', () => () => ({ query: { termo }, params: {} }))

let apiProjects: unknown[] = []
registerEndpoint('/api/project', () => apiProjects)

const project = {
  _id: 'p1',
  userId: 'user-1',
  name: 'Projeto Alpha',
  client: 'Cliente X',
  startDate: '2026-01-01',
  endDate: '2026-02-01',
  favorited: false
}

describe('pages/busca', () => {
  beforeEach(() => {
    navigateToMock.mockClear()
    termo = ''
    apiProjects = []
    refreshNuxtData()
  })

  it('redireciona para a home quando não há termo de busca', async () => {
    termo = ''
    await mountSuspended(BuscaPage)

    expect(navigateToMock).toHaveBeenCalledWith('/')
  })

  it('renderiza o título e o empty state quando a busca não retorna projetos', async () => {
    termo = 'alpha'
    apiProjects = []

    const wrapper = await mountSuspended(BuscaPage)

    expect(wrapper.text()).toContain('Resultado da busca')
    expect(wrapper.text()).toContain('Nenhum projeto')
    expect(wrapper.text()).not.toContain('Projeto Alpha')
    expect(navigateToMock).not.toHaveBeenCalled()
  })

  it('renderiza os projetos retornados pela busca', async () => {
    termo = 'alpha'
    apiProjects = [project]

    const wrapper = await mountSuspended(BuscaPage)

    expect(wrapper.text()).toContain('Resultado da busca')
    expect(wrapper.text()).toContain('Projeto Alpha')
    expect(wrapper.text()).not.toContain('Nenhum projeto')
  })
})
