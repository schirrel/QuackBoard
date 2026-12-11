<template>
  <section class="w-full">
    <ProjectsEmptyState v-if="!projects.length" @click="createNewProjectClick" />
    <section v-else class="flex flex-col gap-6 projects-grid w-full">
      <div class="project-grid__title flex justify-between w-full">
        <TextHeading class="project-card_title" level="2">Projects <span class="text-muted text-sm">({{ projects.length
            }})</span></TextHeading>
        <div class="flex gap-6 items-center">
          <USwitch v-model="onlyFav" label="Apenas Favoritos" color="warning" />
          <USelect v-model="sortBy" :items="sortOptions" label-key="name" class="rounded-lg" />
          <RoundedButton label="Novo projeto" left-icon="i-lucide-circle-plus" link="/project" />

        </div>
      </div>
      <div class="flex gap-6">
        <template v-for="project in projects" :key="project._id">
          <ProjectCard :project="project" />
        </template>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const sortOptions = ref([
  { name: 'Ordem Alfabetica', value: 'name' },
  { name: 'Iniciados mais recentes', value: '-startDate' },
  { name: 'Prazo mais próximo', value: 'endDate' },
])
const sortBy = ref(sortOptions.value[0])
const onlyFav = ref(false)

const { data: projects, refresh } = await useFetch<Project[]>('/api/projects', {
   query: { sortBy, onlyFav},
})

watch(sortBy, () => {
  refresh()
})

async function createNewProjectClick() {
  await navigateTo('/projects')
}
</script>