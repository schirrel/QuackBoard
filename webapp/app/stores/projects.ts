export const useProjectStore = defineStore("projects", () => {
    const query = ref<ProjectSeachQuery>({
      sortBy: 'name:asc',
      onlyFav: false,
      search: ''
    })

    return { query }
});