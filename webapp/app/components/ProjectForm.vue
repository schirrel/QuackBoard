<template>
    <UForm :schema="ProjectZodSchema" :state="state" class="new-project_form flex flex-col w-full m-auto space-y-4"
        @submit="onSubmit">
        <UFormField label="Nome do projeto" hint="(Obrigatório)" name="name" class="form-field">
            <UInput v-model="state.name" class="w-full" />
        </UFormField>

        <UFormField label="Cliente" hint="(Obrigatório)" class="w-full form-field" name="client">
            <UInput v-model="state.client" class="w-full" />
        </UFormField>

        <div class="grid grid-cols-2 gap-6 w-full">
            <UFormField class="w-full form-field" label="Data de Início" hint="(Obrigatório)" name="dateRange.startDate">
                <DatePicker v-model="state.dateRange.start"  class="w-full" />
            </UFormField>
            <UFormField class="w-full form-field" label="Data Final" hint="(Obrigatório)" name="dateRange.endDate">
                <DatePicker v-model="state.dateRange.end" class="w-full" />
            </UFormField>
        </div>
        <UFormField label="Capa do Projeto" class="w-full">
            <div v-if="project.image" class="rounded-lg overflow-hidden w-full h-[395px]">
                <RoundedButton class="absolute right-6 top-6 shadow" variant="solid" color="white"
                    icon='i-ic-baseline-delete-outline' size="md" @click="removeImage" />
                <NuxtImg :preload="{ fetchPriority: 'high' }":src="project.image" :alt="`Foto de capa do projeto ${project.name}`"/>
            </div>
            <UploadArea v-else v-model="file" />
        </UFormField>
        <RoundedButton size="xl" type="submit">
            Salvar Projeto
        </RoundedButton>

    </UForm>
</template>

<script setup lang="ts">
import type * as z from 'zod'
import { ProjectZodSchema } from '../schemas/new-project'
import type { FormSubmitEvent } from '@nuxt/ui';

const emit = defineEmits(['submit', 'removeImage']);

const props = defineProps({
    project: {
        type: Object,
        default() {
            return {}
        }
    }
})
const project = ref(props.project);
type Schema = z.output<typeof ProjectZodSchema>

const state = reactive<Partial<Schema>>({
    name: project.value.name,
    client: project.value.client,
    dateRange: {
        start: project.value.startDate?.slice(0, 10),
        end: project.value.endDate?.slice(0, 10),
    }
})

const file = ref(null);


async function removeImage() {
    if (!project.value) {
        return;
    }
    if (project.value._id) {
        emit('removeImage')
    }
    project.value.image = undefined;
}

async function onSubmit(event: FormSubmitEvent<Schema>) {
    emit('submit', {
        formEvent: event,
        file: file.value,
        project: {...state, image: project.value.image }
    })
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