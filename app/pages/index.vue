<template>
  <ProjectsEmptyState v-if="isEmpty" @click="createNewProjectClick" />
  <section v-else class="flex flex-col gap-6 projects-grid w-full">
    <div class="project-grid__title flex justify-between w-full">
      <TextHeading class="project-card_title" level="2">Projects <span
          class="text-muted text-sm">({{ projects.length }})</span></TextHeading>
      <div class="flex gap-6 align-center">
        <USwitch v-model="onlyFav" label="Apenas Favoritos" />
        <USelect v-model="sortBy" :items="sortOptions" class="rounded-lg"/>
        <RoundedButton label="Novo projeto" left-icon="i-lucide-circle-plus" />

      </div>
    </div>
    <div class="flex gap-6">
      <template v-for="project in projects" :key="project.id">
        <ProjectCard :project="project" />
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const projects = ref([]);

const sortOptions = ref(['Ordem Alfabetica', 'Iniciados mais recentes', 'Prazo mais próximo'])
const sortBy = ref('Ordem Alfabetica')
const onlyFav = ref(false)



projects.value.push({
  id: 1,
  name: "Projeto 1",
  client: "Client",
  startDate: new Date(),
  endDate: new Date(),
  favorite: true,
  image: "default-project-card-header.png"
});


projects.value.push({
  id: 2,
  name: "Projeto 2",
  client: "Client",
  startDate: new Date(),
  endDate: new Date(),
  image: "/default-project-card-header.png"
});

const isEmpty = computed(() => !projects.value.length)

async function createNewProjectClick() {
  await navigateTo('/projects/new')
}

</script>