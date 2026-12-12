<template>
  <section class="w-full h-full">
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
// const busca = computed(() =>  `project-${route.query.termo}`)

const store = useProjectStore();
const { query, projects } = storeToRefs(store)

onMounted(() => {
  if (!route.query.termo) {
    navigateTo('/');
  }
  query.value.search = route.query.termo as string;
  store.fetchProjects();
})
</script>