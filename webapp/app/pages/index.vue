<template>
  <section class="w-full">
    <ProjectsEmptyState v-if="!projects.length" @click="createNewProjectClick" />
    <section v-else class="flex flex-col gap-6 projects-grid w-full">
      <div class="project-grid__title flex justify-between w-full">
        <TextHeading class="project-card_title" level="2">Projects <span class="text-muted text-sm">({{ projects.length
            }})</span></TextHeading>
        <div class="flex gap-6 items-center">
          <USwitch v-model="onlyFav" label="Apenas Favoritos" color="warning" />
          <USelect v-model="sortBy" :items="sortOptions" class="rounded-lg" />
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

const sortOptions = ref(['Ordem Alfabetica', 'Iniciados mais recentes', 'Prazo mais próximo'])
const sortBy = ref('Ordem Alfabetica')
const onlyFav = ref(false)

const { data: projects, pending, error, refresh } = await useFetch<Project[]>('/api/projects')


async function createNewProjectClick() {
  await navigateTo('/projects')
}
</script>