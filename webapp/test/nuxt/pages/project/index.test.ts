import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import NewProjectPage from '~/pages/project/index.vue'
import ProjectForm from '~/components/ProjectForm.vue'

const fetchMock = mockNuxtImport('$fetch', () => vi.fn())
const navigateToMock = mockNuxtImport('navigateTo', () => vi.fn())
const toastAdd = vi.fn()
mockNuxtImport('useToast', () => () => ({ add: toastAdd }))

function submitPayload(file?: File) {
  return {
    formEvent: { data: {} },
    file,
    project: {
      name: 'Novo Projeto',
      client: 'Cliente Y',
      dateRange: { start: '2026-01-01', end: '2026-03-01' }
    }
  }
}

describe('pages/project/index (novo projeto)', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    navigateToMock.mockClear()
    toastAdd.mockClear()
  })

  it('renderiza o cabeçalho e o formulário de projeto', async () => {
    const wrapper = await mountSuspended(NewProjectPage)

    expect(wrapper.text()).toContain('Novo projeto')
    expect(wrapper.findComponent(ProjectForm).exists()).toBe(true)
  })

  it('cria o projeto via POST e navega para a home ao enviar sem arquivo', async () => {
    fetchMock.mockResolvedValue({ _id: 'p9' })
    const wrapper = await mountSuspended(NewProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit('submit', submitPayload())

    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/project',
        expect.objectContaining({
          method: 'POST',
          body: expect.objectContaining({ name: 'Novo Projeto', client: 'Cliente Y' })
        })
      )
      expect(navigateToMock).toHaveBeenCalledWith('/')
    })
    expect(toastAdd).not.toHaveBeenCalled()
  })

  it('envia a imagem quando há arquivo selecionado', async () => {
    fetchMock.mockResolvedValue({ _id: 'p9' })
    const wrapper = await mountSuspended(NewProjectPage)

    const file = new File(['conteudo'], 'capa.png', { type: 'image/png' })
    wrapper.findComponent(ProjectForm).vm.$emit('submit', submitPayload(file))

    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/project/p9/image',
        expect.objectContaining({ method: 'POST' })
      )
    })
  })

  it('mostra um toast de erro quando a criação falha', async () => {
    fetchMock.mockRejectedValue(new Error('boom'))
    const wrapper = await mountSuspended(NewProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit('submit', submitPayload())

    await vi.waitFor(() => {
      expect(toastAdd).toHaveBeenCalled()
    })
  })
})
