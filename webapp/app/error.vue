<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>
<template>
  <UApp>
    <NuxtLayout>
      <div class="w-full flex justify-center">
        <UError
          :error="error"
          :clear="{ size: 'lg', color: 'primary', variant: 'solid', label: 'Voltar  ' }"
        />
      </div>
    </NuxtLayout>
  </UApp>
</template>
