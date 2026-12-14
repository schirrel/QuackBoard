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
            <ProjectForm :project="project" @submit="onSubmit"/>
        </div>
    </section>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { ProjectStateForm, ProjectFormSchema } from '~/schemas/new-project';

type OnSubmitParams = { formEvent: FormSubmitEvent<ProjectFormSchema>, file?: File, project: ProjectStateForm };

const toast = useToast()
const uploadLoadingModal = useUploadLoading();
const globalLoading = useGlobalLoading();

const project = ref<CreateProjectDTO>({
    name: '',
    client: '',
    startDate: '',
    endDate: ''
});


async function uploadFiles(id: string, file?: File | Blob) {
    if (file) {
        uploadLoadingModal.open(project.value.name);
        console.dir(file)
        const fd = new FormData();
        fd.append('files', file);
        try {
            await $fetch(`/api/project/${id}/image`, { method: 'POST', body: fd });
        } catch (error) {
            console.warn('Error uploading files:', error);
            toast.add({
                title: 'Oops',
                description: `Não foi possivel eviar a imagem deste projeto.`,
                duration: 0
            })
        } finally {
            uploadLoadingModal.close()
        }
    }
    navigateTo(`/`)
}

async function onSubmit(event: OnSubmitParams) {
    if (globalLoading.isVisible.value) {
        return;
    }
    globalLoading.open();
    project.value = {
        name: event.project.name,
        client: event.project.client,
        startDate: event.project.dateRange.start,
        endDate: event.project.dateRange.end
    }
    try {
        
        const response = await $fetch<Project>('/api/project', {
            method: 'POST',
            body: project.value,
        });
        uploadFiles(response._id as string, event.file);
    } catch (error) {
        console.warn('Error saving project:', error);
        toast.add({
            title: 'Oops',
            description: `Não foi possivel salva xeste projeto.`,
            duration: 0
        })
    } finally {
        globalLoading.close();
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