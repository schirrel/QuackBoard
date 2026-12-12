export const useProjectStore = defineStore("projects", () => {
    const _projects = ref<ProjectDTO[]>([]);
    const query = ref<ProjectSeachQuery>({
      sortBy: 'name:asc',
      onlyFav: false,
      search: ''
    })

    async function  fetchProjects() {
      const response = await $fetch<ProjectDTO[]>("/api/project", {
        query: query.value
      });

      _projects.value = response;
    }

    const projects = computed(() => _projects.value)

    return {
        fetchProjects,
        projects,
        query
    }
});
