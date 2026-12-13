<template>
    <section class="w-full">
        <nav class="flex flex-col relative w-full my-4 py-4">
            <UButton icon="i-lucide-arrow-left" class="p-0 mb-2 text-purple-900" variant="link" size="sm"
                @click="navigateTo('/')">Voltar</UButton>
            <TextHeading v-if="project" level="2">Projeto {{ project.name }}</TextHeading>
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

                <UFormField label="Capa do Projeto" class="w-full">
                    <div v-if="project.image" class="rounded-lg overflow-hidden w-full h-[395px]">
                        <RoundedButton class="absolute right-6 top-6 shadow" variant="solid" color="white"
                            icon='i-ic-baseline-delete-outline' size="md" @click="removeImage" />
                        <img :src="project.image" :alt="`Foto de capa do projeto ${project.name}`">
                    </div>
                    <UploadArea v-else v-model="file" />
                </UFormField>
                <RoundedButton size="xl" type="submit">
                    Salvar Projeto
                </RoundedButton>

            </UForm>
        </div>

    </section>
</template>

<script setup lang="ts">
import type * as z from 'zod'
import { schema } from '../../schemas/new-project'
import type { ProjectAPI } from '~~/shared/types';
import type { FormSubmitEvent } from '@nuxt/ui';
const route = useRoute()
const project = ref<ProjectAPI>({
    _id: "",
    name: "",
    client: "",
    startDate: "",
    endDate: "",
    image: ""
})
type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
    name: project.value?.name,
    client: project.value?.client,
    startDate: undefined,
    endDate: undefined,
})

const file = ref();
const loading = ref(false);


async function uploadFiles() {
    if (!file.value || !project.value) {
        return;
    }
    console.dir("file.value", file.value);
    const fd = new FormData();
    fd.append('files', file.value);
    try {
        await $fetch(`/api/project/${project.value._id}`, { method: 'POST', body: fd });
    } catch (error) {
        console.log('Error uploading files:', error);
    }
}

function removeImage() {
    console.log('removeImage', project.value);
    if (!project.value) {
        return;
    }

    project.value.image = undefined;
    console.log('removeImage', project.value.image);
}

async function onSubmit(event: FormSubmitEvent<Schema>) {
    if (loading.value) {
        return;
    }
    loading.value = true;
    try {
        await $fetch('/api/projects/' + route.params.id, {
            method: 'PUT',
            body: event.data,
        });
        uploadFiles();
    } catch (err) {
        // todo
        console.log(err);
    } finally {
        loading.value = false;
    }

}

onMounted(async () => {
    project.value = await $fetch<ProjectAPI>(`/api/project/${route.params.id}`)

    state.name = project.value?.name
    state.client = project.value?.client
    state.startDate = project.value?.startDate?.slice(0, 10)
    state.endDate = project.value?.endDate?.slice(0, 10)
})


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