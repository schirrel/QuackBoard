import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import RoundedButton from '~/components/RoundedButton.vue'

describe('RoundedButton', () => {
  it('renderiza o label que vem da prop', async () => {
    const wrapper = await mountSuspended(RoundedButton, {
      props: { label: 'Salvar' }
    })
    expect(wrapper.text()).toContain('Salvar')
  })

  it('emite evento de click', async () => {
    const wrapper = await mountSuspended(RoundedButton, {
      props: { label: 'Salvar' }
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('fica desabilitado quando possui a prop disabled', async () => {
    const wrapper = await mountSuspended(RoundedButton, {
      props: { label: 'Salvar', disabled: true }
    })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})
