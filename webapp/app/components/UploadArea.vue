<template>
    <UFormField
        label="Capa do Projeto" class="w-full" >
        <UFileUpload
            v-model="model" 
            accept="image/*" icon="i-pixel-upload-alt"
            layout="list"
            label="Escolha uma imagem .jpg ou .png no seu dispositivo" class="w-full min-h-48 bg-transparent"
    >

            <template #actions="{ open }">
                <RoundedButton variant="outline" label="Selecionar" @click="open()" />
            </template>
        </UFileUpload>
    </UFormField>
</template>

<script setup lang="ts">
import { defineModel } from 'vue';
const model = defineModel<File>();
</script>