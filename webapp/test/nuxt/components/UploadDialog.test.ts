import { describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import UploadDialog from '~/components/UploadDialog.vue'

describe('UploadDialog', () => {
  it('mostra o nome do projeto na mensagem', async () => {
    await mountSuspended(UploadDialog, {
      props: { name: 'Projeto Beta', open: true }
    })

    await vi.waitFor(() => {
      expect(document.body.textContent).toContain('Salvando imagem do projeto Projeto Beta')
    })
  })
})
