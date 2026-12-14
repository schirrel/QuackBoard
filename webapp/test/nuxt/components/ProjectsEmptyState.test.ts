import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectsEmptyState from '~/components/ProjectsEmptyState.vue'

describe('ProjectsEmptyState', () => {
  it('renderiza o estado vazio padrão', async () => {
    const wrapper = await mountSuspended(ProjectsEmptyState)
    expect(wrapper.text()).toContain('Nenhum projeto')
    expect(wrapper.text()).toContain('Novo projeto')
  })

  it('emite o event do click ao clicar na ação', async () => {
    const wrapper = await mountSuspended(ProjectsEmptyState)
    await wrapper.find('[data-testid="empty-state-action"]').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })
})
