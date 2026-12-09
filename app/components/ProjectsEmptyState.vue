<template>
    <EmptyState 
        title="Nenhum projeto"
        description="Clique no botão abaixo para criar o primeiro e gerenciá-lo."
        action="Novo projeto"
        @click="emits('click')"
    />
</template>

<script setup lang="ts">
const emits = defineEmits(['click']);

</script>