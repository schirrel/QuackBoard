<template>
  <UApp>
  <NuxtLayout>
    <!-- <section>
      <h1 class="font-bold text-purple-900 ">{{ error.status }}</h1>
      <NuxtLink class="text-gray-900" to="/">Go back home</NuxtLink>
    </section> -->
    <!-- <UError :error="error" /> -->
  </NuxtLayout>
  </UApp>
</template>
<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>
