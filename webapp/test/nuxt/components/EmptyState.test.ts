import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import EmptyState from '~/components/EmptyState.vue'

describe('EmptyState', () => {
  it('renderiza título e descrição', async () => {
    const wrapper = await mountSuspended(EmptyState, {
      props: { title: 'Nenhum projeto', description: 'Crie o primeiro projeto.' },
    })

    const titulo = wrapper.find('[data-testid="empty-state-title"]')
    const descricao = wrapper.find('[data-testid="empty-state-description"]')
    expect(titulo.exists()).toBe(true)
    expect(titulo.text()).toContain('Nenhum projeto')
    expect(descricao.exists()).toBe(true)
    expect(descricao.text()).toContain('Crie o primeiro projeto.')
  })

  it('não renderiza botão quando não há action', async () => {
    const wrapper = await mountSuspended(EmptyState, {
      props: { title: 'Título', description: 'Descrição' },
    })

    expect(wrapper.find('[data-testid="empty-state-action"]').exists()).toBe(false)
  })

  it('renderiza a action e emite click ao clicar', async () => {
    const wrapper = await mountSuspended(EmptyState, {
      props: { title: 'Título', description: 'Descrição', action: 'Novo projeto' },
    })

    const button = wrapper.find('[data-testid="empty-state-action"]')
    expect(button.exists()).toBe(true)
    expect(button.text()).toContain('Novo projeto')

    await button.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})