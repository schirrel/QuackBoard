import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { useGlobalLoading } from '~/composables/useGlobalLoading'

describe('useGlobalLoading', () => {

    it('open abre o modal e seta a variavel isVisible em true' , async () => {
        const { isVisible, open} = useGlobalLoading();

        open();
        await nextTick();

        expect(isVisible.value).toBe(true);
    })

    
    it('close fecha o modal e seta a isVisible em false' , async () => {
        const { isVisible, open, close} = useGlobalLoading();

        open();
        await nextTick();
        close();

        expect(isVisible.value).toBe(false);
    })
})