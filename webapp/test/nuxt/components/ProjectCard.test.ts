import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectCard from '~/components/ProjectCard.vue'

// $fetch é um auto-import do Nuxt (binding de módulo), não um global lido em
// tempo de chamada — vi.stubGlobal('$fetch') não intercepta. mockNuxtImport
// troca o auto-import; a factory é hoisted, então o mock vem do retorno.
const fetchMock = mockNuxtImport('$fetch', () => vi.fn())

// handleDelete começa com `await confirm(...)`. Sem mock, o DeleteDialog real
// abre e a promise só resolve quando alguém clica no dialog — o teste trava.
// useDeleteDialog() retorna a função confirm; aqui ela sempre confirma.
mockNuxtImport('useDeleteDialog', () => {
  const confirm = () => Promise.resolve(true)
  return () => confirm
})

const project = {
  _id: 'p1',
  userId: 'user-1',
  name: 'Projeto Alpha',
  client: 'Cliente X',
  startDate: '2026-02-01',
  endDate: '2026-05-02',
  favorited: false,
}

describe('ProjectCard', () => {
  beforeEach(() => {
    fetchMock.mockClear()
  })

  it('renderiza nome do projeto, cliente e datas', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: { project },
    })
    const name = wrapper.find('[data-testid="project-name"]');
    const client = wrapper.find('[data-testid="project-client"]');
    const startDate = wrapper.find('[data-testid="project-startDate"]');
    const endDate = wrapper.find('[data-testid="project-endDate"]');

    expect(name.exists()).toBe(true)
    expect(client.exists()).toBe(true)
    expect(startDate.exists()).toBe(true)
    expect(endDate.exists()).toBe(true)


    expect(name.text()).toContain('Projeto Alpha')
    expect(client.text()).toContain('Cliente X')
    expect(startDate.text()).toContain('01 de fevereiro de 2026')
    expect(endDate.text()).toContain('02 de maio de 2026')
  })

  it('renderiza imagem default se projeto não tiver imagem', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: { project },
    })
    const img = wrapper.find('[data-testid="project-img"]');
    const imgSrc = img.attributes()?.['src'];

    expect(img.exists()).toBe(true)
    expect(imgSrc).toContain('default-project-card-header.png')
  })

  it('renderiza imagem de upload se projeto possuir', async () => {
    const wrapper = await mountSuspended(ProjectCard, {
      props: { project: { ...project, image: 'http://upload.com' } },
    })
    const img = wrapper.find('[data-testid="project-img"]');
    const imgSrc = img.attributes()?.['src'];

    expect(img.exists()).toBe(true)
    expect(imgSrc).toContain('http://upload.com')
  })

  it('chama api de favoritar ao clickar no botao de favorito', async () => {
    fetchMock.mockResolvedValue({ ok: true })
    const wrapper = await mountSuspended(ProjectCard, {
      props: { project: { ...project, image: 'http://upload.com' } },
    })

    const favoritar = wrapper.find('[data-testid="project-favorite"]');
    expect(favoritar.exists()).toBe(true)
    await favoritar.trigger('click')

    expect(fetchMock).toHaveBeenCalledWith('/api/favorite/p1', { method: 'POST' })
  })
  
  it('chama api de deletar projeto ao clicar em Remover', async () => {
    fetchMock.mockResolvedValue({ ok: true })
    const wrapper = await mountSuspended(ProjectCard, {
      props: { project: { ...project, image: 'http://upload.com' } },
    })

    await wrapper.find('[data-testid="project-options"]').trigger('click')

    // O conteúdo do UDropdownMenu é teleportado para o body — fica fora do
    // wrapper, então a busca é no document.
    const remover = Array.from(document.querySelectorAll('[role="menuitem"]'))
      .find(el => el.textContent?.includes('Remover'))
    expect(remover).toBeTruthy()
    remover!.dispatchEvent(new MouseEvent('click', { bubbles: true }))

    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith('/api/project/p1', { method: 'DELETE' })
    })
  })
})