import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createError, readBody } from 'h3'
import { mockNuxtImport, mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import EditProjectPage from '~/pages/project/[id].vue'
import ProjectForm from '~/components/ProjectForm.vue'

const fetchedProject = {
  _id: 'p1',
  userId: 'user-1',
  name: 'Projeto Alpha',
  client: 'Cliente X',
  startDate: '2026-01-01',
  endDate: '2026-02-01',
  favorited: false
}

let putBodies: Record<string, unknown>[] = []
let deleteImageHits = 0
let failPut = false

registerEndpoint('/api/project/p1', { method: 'GET', handler: () => fetchedProject })
registerEndpoint('/api/project/p1', {
  method: 'PUT',
  handler: async (event) => {
    if (failPut) {
      throw createError({ statusCode: 500, statusMessage: 'erro interno' })
    }
    putBodies.push(await readBody(event))
    return { ok: true }
  }
})
registerEndpoint('/api/project/p1/image', {
  method: 'DELETE',
  handler: () => {
    deleteImageHits += 1
    return { ok: true }
  }
})
registerEndpoint('/api/project/p1/image', {
  method: 'POST',
  handler: () => ({ ok: true })
})

mockNuxtImport('useRoute', () => () => ({ params: { id: 'p1' }, query: {} }))
const toastAdd = vi.fn()
mockNuxtImport('useToast', () => () => ({ add: toastAdd }))

function submitPayload(overrides: Record<string, unknown> = {}) {
  return {
    formEvent: { data: {} },
    file: undefined,
    project: {
      name: 'Projeto Alpha Editado',
      client: 'Cliente X',
      dateRange: { start: '2026-01-01', end: '2026-02-01' },
      image: undefined,
      ...overrides
    }
  }
}

describe('pages/project/[id] (editar projeto)', () => {
  beforeEach(() => {
    putBodies = []
    deleteImageHits = 0
    failPut = false
    toastAdd.mockClear()
    refreshNuxtData()
  })

  it('renderiza o nome do projeto e o formulário', async () => {
    const wrapper = await mountSuspended(EditProjectPage)

    expect(wrapper.text()).toContain('Projeto Projeto Alpha')
    expect(wrapper.findComponent(ProjectForm).exists()).toBe(true)
  })

  it('faz PUT quando o projeto foi alterado', async () => {
    const wrapper = await mountSuspended(EditProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit('submit', submitPayload())

    await vi.waitFor(() => {
      expect(putBodies).toHaveLength(1)
    })
    expect(putBodies[0]).toMatchObject({ _id: 'p1', name: 'Projeto Alpha Editado' })
    expect(toastAdd).not.toHaveBeenCalled()
  })

  it('não chama a API quando o projeto não mudou', async () => {
    const wrapper = await mountSuspended(EditProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit(
      'submit',
      submitPayload({
        name: 'Projeto Alpha',
        client: 'Cliente X',
        dateRange: { start: '2026-01-01', end: '2026-02-01' }
      })
    )

    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(putBodies).toHaveLength(0)
    expect(toastAdd).not.toHaveBeenCalled()
  })

  it('remove a imagem via DELETE ao emitir removeImage', async () => {
    const wrapper = await mountSuspended(EditProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit('removeImage')

    await vi.waitFor(() => {
      expect(deleteImageHits).toBe(1)
    })
  })

  it('mostra um toast de erro quando o PUT falha', async () => {
    failPut = true
    const wrapper = await mountSuspended(EditProjectPage)

    wrapper.findComponent(ProjectForm).vm.$emit('submit', submitPayload())

    await vi.waitFor(() => {
      expect(toastAdd).toHaveBeenCalled()
    })
  })
})
