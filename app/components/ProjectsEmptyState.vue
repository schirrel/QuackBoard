<template>
    <EmptyState 
        title="Nenhum projeto"
        description="Clique no botão abaixo para criar o primeiro e gerenciá-lo."
        action="Novo projeto"
        @click="emits('newProject')"
    />
</template>

<script setup lang="ts">
import {  defineEmits} from 'vue';
const emits = defineEmits(['newProject']);

</script>