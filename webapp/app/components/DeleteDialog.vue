<script lang="ts" setup>
interface DeleteDialogOptions {
    title?: string
    description?: string
    callout?: string
}

const props = defineProps<DeleteDialogOptions>()

const emits = defineEmits<{
    close: [value: boolean]
}>()
</script>

<template>
    <UModal :ui="{ footer: 'justify-around', header: 'border-none', body: 'border-none' }" class="overflow-visible">
        <template #header>
            <div class="flex flex-col place-items-center w-full -mt-[40px] gap-4">
                <div
                    class="bg-primary rounded-full w-[64px] h-[64px] text-white flex place-content-center place-items-center shadow">
                    <UIcon name="i-ic-baseline-delete-outline" class="text-white size-5" />
                </div>
                <TextHeading level="2">{{ props.title }}</TextHeading>
                <hr class="border-top border-[#8C8B93] w-full">
            </div>
        </template>
        <template #body>
            <div class="flex flex-col items-center justify-center gap-3">
                {{ description }}
                <span v-if="callout" class="confirm-callout font-bold text-xxl">{{ callout }}</span>
            </div>
        </template>
        <template #footer>
            <RoundedButton label="Cancelar" size="md" variant="outline" @click="emits('close', false)" />
            <RoundedButton label="Confirmar" size="md" @click="emits('close', true)" />
        </template>
    </UModal>
</template>

<style scopped>
.confirm-callout {
    font-size: 22px
}
</style>