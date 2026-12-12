export const useSearchStore = defineStore("search", () => {
    const search = ref<string>('');
    return {
        search
    }
});
