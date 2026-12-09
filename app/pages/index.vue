<template>
  <ProjectsEmptyState v-if="isEmpty" />
</template>

<script setup lang="ts">
import { ref } from 'vue'; 
const isEmpty = ref(true);
</script>