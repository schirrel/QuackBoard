<template>
  <section class="w-full h-full">
    <ProjectsEmptyState v-if="!query.onlyFav && !projects?.length" @click="createNewProjectClick" />
    <section v-else class="flex flex-col gap-6 projects-grid w-full">
      <div class="project-grid__title flex justify-between w-full">
        <TextHeading class="project-card_title" level="2">Projects <span class="text-muted text-sm">({{ projects?.length }})</span></TextHeading>

        <div class="flex gap-6 items-center">
          <USwitch v-model="query.onlyFav" label="Apenas Favoritos" color="warning" />
          <USelect v-model="query.sortBy" :items="sortOptions" label-key="name" value-key="value" class="rounded-lg" />
          <RoundedButton label="Novo projeto" left-icon="i-lucide-circle-plus" link="/project" />
        </div>
      </div>
      <div class="flex gap-6 w-full flex-wrap">
        <template v-for="project in projects" :key="(project._id as string)">
          <ProjectCard :project="project" />
        </template>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const store = useProjectStore();
const { query, projects } = storeToRefs(store)

const sortOptions = ref([
  { name: 'Ordem Alfabetica', value: 'name:asc' },
  { name: 'Iniciados mais recentes', value: 'startDate:desc' },
  { name: 'Prazo mais próximo', value: 'endDate:desc' },
])

watch(query, () => {
  store.fetchProjects()
}, {
  deep: true,
  immediate: true
})    

async function createNewProjectClick() {
  await navigateTo('/project')
}
</script>