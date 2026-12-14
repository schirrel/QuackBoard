import { beforeEach, describe, expect, it } from 'vitest'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import IndexPage from '~/pages/index.vue'

let apiProjects: unknown[] = []
registerEndpoint('/api/project', () => apiProjects)

beforeEach(() => {
  refreshNuxtData()
})

const project = {
  _id: 'p1',
  userId: 'user-1',
  name: 'Projeto Alpha',
  client: 'Cliente X',
  startDate: '2026-01-01',
  endDate: '2026-02-01',
  favorited: false
}

describe('pages/index', () => {
  it('renderiza os projetos retornados pela API', async () => {
    apiProjects = [project]

    const wrapper = await mountSuspended(IndexPage)

    expect(wrapper.text()).toContain('Projeto Alpha')
    expect(wrapper.text()).toContain('(1)')
  })

  it('mostra o empty state quando não há projetos', async () => {
    apiProjects = []

    const wrapper = await mountSuspended(IndexPage)

    expect(wrapper.text()).toContain('Nenhum projeto')
    expect(wrapper.text()).not.toContain('Projeto Alpha')
  })
})
