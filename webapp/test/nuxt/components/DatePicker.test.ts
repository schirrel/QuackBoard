import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DatePicker from '~/components/DatePicker.vue'

describe('DatePicker', () => {
  it('renderiza o campo de data', async () => {
    const wrapper = await mountSuspended(DatePicker, { props: { modelValue: '' } })
    expect(wrapper.find('input').exists()).toBe(true)
  })

  it('renderiza o botão para abrir o calendário', async () => {
    const wrapper = await mountSuspended(DatePicker, { props: { modelValue: '' } })
    expect(wrapper.find('[aria-label="Select a date"]').exists()).toBe(true)
  })
})
