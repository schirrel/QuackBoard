<template>
  <ProjectsEmptyState v-if="isEmpty" @click="createNewProjectClick"/>
</template>

<script setup lang="ts">
import { ref } from 'vue'; 
const isEmpty = ref(true);


async function createNewProjectClick() {
 await navigateTo('/projects/new')
}

</script>