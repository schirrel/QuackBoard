<script setup lang="ts">
import { pt_br } from '@nuxt/ui/locale'
import { useUser } from '@/composables/useUser'
const { initialize } = useUser()
onMounted(() => {
  initialize()
})
</script>

<template>
  <UApp :locale="pt_br">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
