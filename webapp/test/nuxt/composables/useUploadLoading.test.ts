import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { useUploadLoading } from '~/composables/useUploadLoading'

describe('useUploadLoading', () => {

    it('open abre o modal e seta a variavel isVisible em true' , async () => {
        const { isVisible, open} = useUploadLoading();

        open("project name");
        await nextTick();

        expect(isVisible.value).toBe(true);
    })

    
    it('close fecha o modal e seta a isVisible em false' , async () => {
        const { isVisible, open, close} = useUploadLoading();

        open("project name");
        await nextTick();
        close();

        expect(isVisible.value).toBe(false);
    })
})