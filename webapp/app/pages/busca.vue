<template>
  <section class="w-full">
    <nav class="flex flex-col relative w-full my-4 py-4">
        <ULink raw to="/" class="p-0 mb-2 text-purple-900 text-xs">
            <UIcon name="i-lucide-arrow-left" />
            Voltar
        </ULink >
        <TextHeading level="2">Resultado da busca</TextHeading>
    </nav>
    <ProjectsEmptyState v-if="!query.onlyFav && !projects?.length" @click="()=>{}" />
    <section v-else class="flex flex-col gap-6 projects-grid w-full">
      <div class="flex gap-6">
        <template v-for="project in projects" :key="(project._id as string)">
          <ProjectCard :project="project" />
        </template>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()

const store = useProjectStore();
const { query } = storeToRefs(store)
definePageMeta({
  layout: 'search',
})

const termo = computed(() => (route.query.termo as string) ?? '')

if (!termo.value) {
  navigateTo('/');
}

watch(termo, (value) => {
  query.value.search = value
}, { immediate: true })

const { data } = await useFetch<ProjectDTO[]>('/api/project', {
  query: { search: termo },
})

const projects = computed(() => data.value ?? [])
</script>