<template>
    <section class="w-full">
           <nav class="flex flex-col relative w-full my-4 py-4">
            <UButton icon="i-lucide-arrow-left" class="p-0 mb-2 text-purple-900" variant="link" size="sm" @click="navigateTo('/')">Voltar</UButton>
            <TextHeading level="2">Novo projeto</TextHeading>
        </nav>

        <div class="new-project_form_wrapper border flex relative w-full rounded ">
            <form class="new-project_form flex flex-col w-full  m-auto">
                <UFormField label="Nome do projeto" hint="(Obrigatório)">
                    <UInput v-model="name" class="w-full" required />
                </UFormField>

                <UFormField label="Cliente" hint="(Obrigatório)"  class="w-full">
                    <UInput  v-model="client" class="w-full" required />
                </UFormField>

                <div class="grid grid-cols-2 gap-6 w-full">
                    <UFormField class="w-full" label="Data de Início" hint="(Obrigatório)"  >
                        <UInputDate v-model="dataInicio" class="w-full" required />
                    </UFormField>
                    <UFormField class="w-full" label="Data Final" hint="(Obrigatório)">
                        <UInputDate  v-model="dataFim" class="w-full"  />
                    </UFormField>
                </div>

                
                <UFormField label="Capa do Projeto" class="w-full">
                      <UFileUpload icon="i-pixel-upload-alt" label="Escolha uma imagem .jpg ou .png no seu dispositivo"  class="w-full min-h-48 bg-transparent" />
                      <template #actions> Teste </template>
                      <template #file-trailing>file-trailing</template>
                </UFormField>
                <UButton size="lg" class="rounded-full text-white w-full text-center justify-center content-center items-center bg-purple-400">
                    Salvar Projeto
                </UButton>
            </form>
        </div>
    </section>
</template>

<script setup lang="ts">
const name = ref('')
const client = ref('')
const dataInicio = ref('')
const dataFim = ref('')
</script>

<style scoped>
.new-project_form  {
    gap: 32px;
    max-width: 700px
}
.new-project_form_wrapper {
border-color: #DCDCDC;
padding-top: 52px;
padding-bottom: 52px;
gap: 32px
}
</style>