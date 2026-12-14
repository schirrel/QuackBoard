<script setup lang="ts">
const model = defineModel<File>()
const preview = ref<string | undefined>()
function onUpdateFiles(file: File) {
  if (!(file instanceof File)) return file
  preview.value = URL.createObjectURL(file)
}
function removeImage() {
  preview.value = undefined
  model.value = undefined
}
</script>

<template>
  <UFileUpload
    v-model="model"
    accept="image/*"
    icon="i-pixel-upload-alt"
    label="Escolha uma imagem .jpg ou .png no seu dispositivo"
    class="w-full min-h-48 bg-transparent"
    @update:model-value="onUpdateFiles"
  >
    <template v-if="preview" #default>
      <div class="rounded-lg overflow-hidden w-full md:h-[395px]">
        <RoundedButton
          class="absolute right-6 top-6 shadow"
          variant="solid"
          color="white"
          icon="i-ic-baseline-delete-outline"
          size="md"
          @click="removeImage"
        />
        <NuxtImg
          :preload="{ fetchPriority: 'high' }"
          :src="preview"
          alt="Foto de capa do projeto"
        />
      </div>
    </template>
    <template #actions="{ open }">
      <RoundedButton variant="outline" label="Selecionar" @click="open()" />
    </template>
  </UFileUpload>
</template>
