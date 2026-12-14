import { describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import GlobalLoadingDialog from '~/components/GlobalLoadingDialog.vue'

describe('GlobalLoadingDialog', () => {
  it('renderiza o logo e a barra de progresso quando aberto', async () => {
    await mountSuspended(GlobalLoadingDialog, { props: { open: true } })

    await vi.waitFor(() => {
      expect(document.querySelector('.global-loading')).toBeTruthy()
    })
    expect(document.querySelector('.sky svg')).toBeTruthy()
  })
})
