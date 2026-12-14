import { afterEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DeleteDialog from '~/components/DeleteDialog.vue'

let wrapper: Awaited<ReturnType<typeof mountSuspended>> | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function clickButtonByText(label: string) {
  const btn = Array.from(document.querySelectorAll('button'))
    .reverse()
    .find((el) => el.textContent?.trim() === label)
  expect(btn).toBeTruthy()
  btn!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
}

describe('DeleteDialog', () => {
  it('renderiza título, descrição e callout', async () => {
    wrapper = await mountSuspended(DeleteDialog, {
      props: { title: 'Remover projeto', description: 'Tem certeza?', callout: 'Alpha', open: true }
    })

    await vi.waitFor(() => {
      expect(document.body.textContent).toContain('Remover projeto')
      expect(document.body.textContent).toContain('Tem certeza?')
      expect(document.body.textContent).toContain('Alpha')
    })
  })

  it('emite close(false) ao cancelar', async () => {
    wrapper = await mountSuspended(DeleteDialog, {
      props: { title: 'Remover', description: 'ok', open: true }
    })
    await vi.waitFor(() =>
      expect(
        Array.from(document.querySelectorAll('button')).some(
          (b) => b.textContent?.trim() === 'Cancelar'
        )
      ).toBe(true)
    )
    clickButtonByText('Cancelar')

    expect(wrapper!.emitted('close')?.[0]).toEqual([false])
  })

  it('emite close(true) ao confirmar', async () => {
    wrapper = await mountSuspended(DeleteDialog, {
      props: { title: 'Remover', description: 'ok', open: true }
    })
    await vi.waitFor(() =>
      expect(
        Array.from(document.querySelectorAll('button')).some(
          (b) => b.textContent?.trim() === 'Confirmar'
        )
      ).toBe(true)
    )
    clickButtonByText('Confirmar')

    expect(wrapper!.emitted('close')?.[0]).toEqual([true])
  })
})
