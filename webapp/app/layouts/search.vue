<template>
    <main>
        <header class="search-header z-10 w-full shadow bg-white m-0 px-4 py-1 border border-purple-900 rounded-lg min-h-10 gap-4 rounded-none h-[80px] text-lg flex align-center items-center">
            <UIcon color="primary" name="i-lucide-search" class="p-3 size-4" />
            <UInput 
                v-model="localSearch" size="lg" variant="none"
                placeholder="Digite o nome do projeto..." class="w-full"
                @input="handleInput"
                @keydown.enter="search" />
        </header>
        <div class="main_container search-container">
            <slot />
        </div>
    </main>
</template>
<script setup lang="ts">import { useDebounceFn } from '@vueuse/core'

const route = useRoute()
const store = useProjectStore();

const { query } = storeToRefs(store)

const localSearch = ref((route.query.termo as string) ?? "")


function saveHistory() {
    fireAndForget($fetch('/api/search', {
        method: "POST",
        body: { query: localSearch.value }
    }));
}

function search() {
    query.value.search  = localSearch.value;
    saveHistory();
    navigateTo(`/busca?termo=${localSearch.value}`);
}

const handleInput = useDebounceFn(async (text: string) => {
  if (!text.trim() || text.length < 4) {
    return
  }
  if (text.length )
 query.value.search  = localSearch.value;
}, 300, { maxWait: 1000 })

onBeforeUnmount(() => {
    query.value.search  = "";
});
</script>

<style scoped>
.search-header {
    height: 80px;
    border: 1px solid #000000;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    width: 100vw;
    padding: 0 40px;
}
</style>