<template>
    <section class="w-full">
        <nav class="flex flex-col relative w-full my-4 py-4">
            <UButton icon="i-lucide-arrow-left" class="p-0 mb-2 text-purple-900" variant="link" size="sm"
                @click="navigateTo('/')">Voltar</UButton>
            <TextHeading v-if="project" level="2">Projeto {{ project.name }}</TextHeading>
        </nav>


        <div class="new-project_form_wrapper border flex relative w-full rounded ">
            <ProjectForm :project="project" @submit="onSubmit" @remove-image="removeImage" />

        </div>

    </section>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { ProjectStateForm, ProjectFormSchema } from '~/schemas/new-project';

type OnSubmitParams = { formEvent: FormSubmitEvent<ProjectFormSchema>, file?: File, project: ProjectStateForm };

const route = useRoute()

const { data: project, error } = await useFetch<Project>(`/api/project/${route.params.id}`)

if (!project.value) {
    throw createError({
        statusCode: error.value?.statusCode ?? 404,
        message: 'Não foi possível carregar o projeto',
        fatal: true,
    })
}

const toast = useToast()
const uploadLoadingModal = useUploadLoading();
const globalLoading = useGlobalLoading();

async function removeImage() {
    
        globalLoading.open();
        try {
        await $fetch(`/api/project/${project.value!._id}/image`, { method: 'DELETE'});
        } catch (error) {
            console.warn('Error saving project:', error);
            toast.add({
                title: 'Oops',
                description: `Não foi possivel remover a imagem do projeto.`,
                duration: 0
            })
        } finally {
            globalLoading.close();
        }
}
async function uploadFiles(file: File) {
    uploadLoadingModal.open(project.value!.name);
    const fd = new FormData();
    fd.append('files', file);
    try {
        await $fetch(`/api/project/${project.value!._id}/image`, { method: 'POST', body: fd });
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

async function onSubmit(event: OnSubmitParams) {
    if (globalLoading.isVisible.value) {
        return;
    }
    const projectToUpdate = {
        _id: project.value!._id,
        userId: project.value!.userId,
        name: event.project.name,
        client: event.project.client,
        startDate: event.project.dateRange.start,
        endDate: event.project.dateRange.end,
        image: event.project.image
    }

    if (projectEquals(project.value!, projectToUpdate)) {
        globalLoading.open();
        try {
            await $fetch('/api/project/' + project.value!._id, {
                method: 'PUT',
                body: projectToUpdate,
            });
        } catch (error) {
            console.warn('Error saving project:', error);
            toast.add({
                title: 'Oops',
                description: `Não foi possivel alterar este projeto.`,
                duration: 0
            })
        } finally {
            globalLoading.close();
        }
    }
    if (event.file) {
        uploadFiles(event.file);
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