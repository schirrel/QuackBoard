<template>
  <section class="w-full">
    <ProjectsEmptyState v-if="!query.onlyFav && !projects?.length" @click="createNewProjectClick" />
    <section v-else class="flex flex-col gap-6 projects-grid w-full">
      <div class="project-grid__title flex flex-col md:flex-row justify-between w-full">
        <TextHeading class="project-card_title" level="2"
          >Projects <span class="text-muted text-sm">({{ projects?.length }})</span></TextHeading
        >

        <div class="flex gap-2 md:gap-6 items-center justify-center flex-wrap md:flex-unwrap">
          <USwitch v-model="query.onlyFav" label="Apenas Favoritos" color="warning" />
          <USelect
            v-model="query.sortBy"
            :items="sortOptions"
            label-key="name"
            value-key="value"
            class="rounded-lg"
          />
          <RoundedButton label="Novo projeto" left-icon="i-lucide-circle-plus" link="/project" />
        </div>
      </div>
      <div class="flex gap-6 w-full flex-wrap">
        <template v-for="project in projects" :key="project._id as string">
          <ProjectCard :project="project" @refresh-search="refresh" />
        </template>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const router = useRouter()

const store = useProjectStore()
const { query } = storeToRefs(store)

const { data: projects, refresh } = await useFetch<Project[]>('/api/project', {
  query: {
    sortBy: computed(() => query.value.sortBy),
    onlyFav: computed(() => query.value.onlyFav)
  }
})

watch(
  query,
  async (newValue) => {
    const newQuery: Record<string, string> = {}
    if (newValue.onlyFav) {
      newQuery.onlyFav = 'true'
    }
    newQuery.sortBy = newValue.sortBy
    await router.replace({
      query: newQuery
    })
  },
  {
    deep: true
  }
)

const sortOptions = ref([
  { name: 'Ordem Alfabetica', value: 'name:asc' },
  { name: 'Iniciados mais recentes', value: 'startDate:desc' },
  { name: 'Prazo mais próximo', value: 'endDate:asc' }
])

async function createNewProjectClick() {
  await navigateTo('/project')
}
</script>
