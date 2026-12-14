import { describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectForm from '~/components/ProjectForm.vue'
import UploadArea from '~/components/UploadArea.vue'
import RoundedButton from '~/components/RoundedButton.vue'

const validProject = {
  _id: 'p1',
  name: 'Projeto Alpha',
  client: 'Cliente X',
  startDate: '2026-01-01',
  endDate: '2026-02-01'
}

describe('ProjectForm', () => {
  it('renderiza os campos do formulário', async () => {
    const wrapper = await mountSuspended(ProjectForm, { props: { project: {} } })
    const text = wrapper.text()
    expect(text).toContain('Nome do projeto')
    expect(text).toContain('Cliente')
    expect(text).toContain('Data de Início')
    expect(text).toContain('Data Final')
    expect(text).toContain('Salvar Projeto')
  })

  it('mostra a área de upload quando o projeto não tem imagem', async () => {
    const wrapper = await mountSuspended(ProjectForm, { props: { project: {} } })
    expect(wrapper.findComponent(UploadArea).exists()).toBe(true)
  })

  it('mostra a imagem atual quando o projeto já possui capa', async () => {
    const wrapper = await mountSuspended(ProjectForm, {
      props: {
        project: { _id: 'p1', name: 'Alpha', image: 'http://img.test/capa.png' }
      }
    })
    expect(wrapper.findComponent(UploadArea).exists()).toBe(false)
    expect(wrapper.text()).toContain('Capa do Projeto')
  })

  it('emite submit com os dados do formulário quando válido', async () => {
    const wrapper = await mountSuspended(ProjectForm, { props: { project: validProject } })

    await wrapper.find('form').trigger('submit')

    await vi.waitFor(() => {
      expect(wrapper.emitted('submit')).toBeTruthy()
    })
    const payload = wrapper.emitted('submit')![0][0] as { project: { name: string } }
    expect(payload.project.name).toBe('Projeto Alpha')
  })

  it('emite removeImage ao clicar no botão de remover a capa', async () => {
    const wrapper = await mountSuspended(ProjectForm, {
      props: { project: { ...validProject, image: 'http://img.test/capa.png' } }
    })

    await wrapper.findAllComponents(RoundedButton)[0].trigger('click')

    await vi.waitFor(() => {
      expect(wrapper.emitted('removeImage')).toBeTruthy()
    })
  })
})
