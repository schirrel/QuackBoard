<template>
    <section class="w-full">
        <nav class="flex flex-col relative w-full my-4 py-4">
            <ULink raw to="/" class="p-0 mb-2 text-purple-900 text-xs">
                <UIcon name="i-lucide-arrow-left" />
                Voltar
            </ULink>
            <TextHeading level="2">Novo projeto</TextHeading>
        </nav>

        <div class="new-project_form_wrapper border flex relative w-full rounded ">
            <UForm :schema="schema" :state="state" class="new-project_form flex flex-col w-full m-auto space-y-4"
                @submit="onSubmit">
                <UFormField label="Nome do projeto" hint="(Obrigatório)" name="name" class="form-field">
                    <UInput v-model="state.name" class="w-full" />
                </UFormField>

                <UFormField label="Cliente" hint="(Obrigatório)" class="w-full form-field" name="client">
                    <UInput v-model="state.client" class="w-full" />
                </UFormField>

                <div class="grid grid-cols-2 gap-6 w-full">
                    <UFormField class="w-full form-field" label="Data de Início" hint="(Obrigatório)" name="startDate">
                        <DatePicker v-model="state.startDate" />
                    </UFormField>
                    <UFormField class="w-full form-field" label="Data Final" hint="(Obrigatório)" name="endDate">
                        <DatePicker v-model="state.endDate" />
                    </UFormField>
                </div>
                <UploadArea v-model="file" />
                <UProgress animation="swing" v-if="loading" />
                <RoundedButton size="xl" type="submit">
                    Salvar Projeto
                </RoundedButton>

            </UForm>
        </div>
    </section>
</template>

<script setup lang="ts">
import type * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { schema } from '@/schemas/new-project'
import { useUser } from '@/composables/useUser'
const { userId } = useUser();

const loading = ref(false);

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
    name: undefined,
    client: undefined,
    startDate: undefined,
    endDate: undefined
})

const file = ref<string | Blob>("");

async function uploadFiles(id: string) {
    if (file.value) {
        const fd = new FormData();
        fd.append('files', file.value);
        try {
            await $fetch(`/api/project/${id}`, { method: 'POST', body: fd });
        } catch (error) {
            console.log('Error uploading files:', error);
        }
    }

    navigateTo(`/project/${id}`)
}

async function onSubmit(event: FormSubmitEvent<Schema>) {
    if (loading.value) {
        return;
    }
    loading.value = true;
    try {
        const finalBody = {
            ...event.data
        }
        const response = await $fetch<ProjectDTO>('/api/project', {
            method: 'POST',
            body: finalBody,
        });
        uploadFiles(response._id);
    } catch (err) {
        // todo
        console.log(err);
    } finally {
        loading.value = false;
    }

}
</script>

<style>
.new-project_form {
    gap: 32px;
    max-width: 700px
}

.new-project_form_wrapper {
    border-color: #DCDCDC;
    padding-top: 52px;
    padding-bottom: 52px;
    gap: 32px
}

.form-field:has([aria-invalid="true"]) [data-slot="labelWrapper"],
.form-field:has([data-slot="error"]) [data-slot="labelWrapper"],
.form-field:has([aria-invalid="true"]) [data-slot],
.form-field:has([data-slot="error"]) [data-slot] {
    color: var(--ui-error);
}
</style>