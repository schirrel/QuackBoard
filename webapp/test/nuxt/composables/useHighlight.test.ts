import { afterEach, describe, expect, it } from 'vitest'
import { shallowRef } from 'vue'
import { useHighlight } from '~/composables/useHighlight'

let el: HTMLElement

function textElement(text: string) {
  el = document.createElement('div')
  el.textContent = text
  document.body.appendChild(el)
  return el
}

afterEach(() => {
  el?.remove()
})

describe('useHighlight', () => {
  it('aplica e remove o highlight usando o fallback legado', () => {
    const ref = shallowRef(textElement('abcdef'))
    const { apply, clear } = useHighlight()

    apply(ref, 'cd', 'abcdef')
    expect(el.innerHTML).toContain('class="highlight"')
    expect(el.textContent).toBe('abcdef')

    clear()
    expect(el.querySelector('.highlight')).toBeNull()
  })

  it('não altera o elemento quando o termo não aparece no texto', () => {
    const ref = shallowRef(textElement('abcdef'))

    useHighlight().apply(ref, 'zz', 'abcdef')
    expect(el.innerHTML).not.toContain('highlight')
  })

  it('não faz nada quando o termo de busca está vazio', () => {
    const ref = shallowRef(textElement('abcdef'))

    useHighlight().apply(ref, '', 'abcdef')
    expect(el.innerHTML).not.toContain('highlight')
  })
})
