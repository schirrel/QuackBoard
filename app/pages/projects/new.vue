<template>
    <section class="w-full">
        <nav class="flex flex-col relative w-full my-4 py-4">
            <UButton 
                icon="i-lucide-arrow-left" class="p-0 mb-2 text-purple-900" variant="link" size="sm"
                @click="navigateTo('/')">Voltar</UButton>
            <TextHeading level="2">Novo projeto</TextHeading>
        </nav>

        <div class="new-project_form_wrapper border flex relative w-full rounded ">
            <UForm :schema="schema" :state="state" class="new-project_form flex flex-col w-full m-auto space-y-4" @submit="onSubmit">
                <UFormField label="Nome do projeto" hint="(Obrigatório)" name="name" class="form-field">
                    <UInput v-model="state.name" class="w-full" />
                </UFormField>

                <UFormField label="Cliente" hint="(Obrigatório)" class="w-full form-field" name="client" >
                    <UInput v-model="state.client" class="w-full"/>
                </UFormField>

                <div class="grid grid-cols-2 gap-6 w-full">
                    <UFormField class="w-full form-field" label="Data de Início" hint="(Obrigatório)" name="startDate">
                        <UInputDate v-model="state.startDate" class="w-full"/>
                    </UFormField>
                    <UFormField class="w-full form-field" label="Data Final" hint="(Obrigatório)" name="endDate">
                        <UInputDate v-model="state.endDate" class="w-full" />
                    </UFormField>
                </div>

                <UploadArea />
                <RoundedButton size="xl" type="submit">
                    Salvar Projeto
                </RoundedButton>

            </UForm>
        </div>
    </section>
</template>

<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
    name: z.string('Por favor, digite ao menos duas palavras').refine(
        (val) => {
            if (!val || val.trim() === "") return true;
            const words = val
                .trim()
                .split(/\s+/)
                .filter((word) => word.length > 0);
            return words.length >= 2
        },
        {
            message: "Por favor, digite ao menos duas palavras",
        }),
    client: z.string('Por favor, digite ao menos uma palavra'),
    startDate: z.date({
        error: issue => issue.input === undefined ? "Selecione uma data válida" : "Selecione uma data válida"
    }),
    endDate: z.date({
        error: issue => issue.input === undefined ? "Selecione uma data válida" : "Selecione uma data válida"
    })
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
    name: undefined,
    client: undefined,
    startDate: undefined,
    endDate: undefined

})


async function onSubmit(event: FormSubmitEvent<Schema>) {
  console.log(event.data)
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
.form-field:has([data-slot="error"]) [data-slot]  {
    color: var(--ui-error); 
}
</style>    