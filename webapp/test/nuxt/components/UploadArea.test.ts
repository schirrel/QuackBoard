import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import UploadArea from '~/components/UploadArea.vue'

describe('UploadArea', () => {
  it('renderiza a instrução de upload', async () => {
    const wrapper = await mountSuspended(UploadArea)
    expect(wrapper.text()).toContain('Escolha uma imagem')
  })

  it('renderiza o botão Selecionar', async () => {
    const wrapper = await mountSuspended(UploadArea)
    const buttons = wrapper.findAll('button').map((b) => b.text())
    expect(buttons.some((text) => text.includes('Selecionar'))).toBe(true)
  })
})
