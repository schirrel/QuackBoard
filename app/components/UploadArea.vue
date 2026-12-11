<template>
    <UFormField label="Capa do Projeto" class="w-full">
        <UFileUpload 
            accept="image/*"
            icon="i-pixel-upload-alt" label="Escolha uma imagem .jpg ou .png no seu dispositivo"
            class="w-full min-h-48 bg-transparent">

            <template #actions="{ open }">
                <RoundedButton variant="outline" label="Selecionar" @click="open()" />
            </template>
        </UFileUpload>
    </UFormField>
</template>