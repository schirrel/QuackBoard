import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectForm from '~/components/ProjectForm.vue'
import UploadArea from '~/components/UploadArea.vue'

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
})
