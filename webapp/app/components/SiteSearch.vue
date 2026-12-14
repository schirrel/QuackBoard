<template>
    <section ref="searchbar" class="site-search z-10"
        :class="{ 'w-full shadow bg-white fixed! top-0 left-0 m-0 px-4 py-1 border border-purple-900 rounded-lg gap-4': searchboxOpen, 'w-auto': !searchboxOpen }">
        <form class="flex q-auto min-h-[70px]" @submit.prevent="onSubmit">
            <UButton :color="searchboxOpen ? 'primary' : 'white'" icon="i-lucide-search" class="p-1" variant="link"
                size="sm" @click="buttonClicked" />
            <UInput @input="(evt) => handleInput(evt.target.value)" v-if="searchboxOpen" ref="inputSearch"
                v-model="localSearch" size="lg" variant="none" placeholder="Digite o nome do projeto..."
                class="w-full" />
        </form>
        <div v-if="searchboxOpen && historyResults.length" class="w-full text-purple-900">
            <ol>
                <li v-for="search in historyResults" :key="(search._id as string)"
                    class="search-result__item cursor-pointer text-muted h-10 items-center w-full align-center  content-center hover:bg-neutral-100"
                    @click="redoSearch(search.query)">
                    <UIcon class="size-6 cursor-pointer text-primary" variant="ghost" name="i-material-symbols-light-history" />
                    <span>{{ search.query }} </span>
                    <UButton 
                        size="lg" variant="ghost" icon="i-material-symbols-light-close-rounded"
                        class="px-2 cursor-pointer hover:bg-primary-500 hover:text-white" @click.stop.prevent="() => deleteHistory((search._id as string))" />
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">

import { onClickOutside, useDebounceFn } from '@vueuse/core';
import { useTemplateRef } from 'vue';


const toast = useToast()
const Hightlight = useHighlight();
const route = useRoute()
const store = useProjectStore();
const { query } = storeToRefs(store)

const target = useTemplateRef('searchbar');
const inputSearch = useTemplateRef('inputSearch');

const localSearch = ref((route.query.termo as string) ?? "")
const searchboxOpen = ref(route.path === '/busca' && !!route.query.termo);
const historyResults = ref<SearchHistory[]>([]);

const searchTerm = computed(() => query.value.search);

async function buttonClicked() {
    if (!searchboxOpen.value) {
        searchboxOpen.value = true;
        inputSearch.value?.inputRef?.focus();
        try {
            const recents = await $fetch<SearchHistory[]>('/api/search/history')
            historyResults.value = recents
        } catch {
            toast.add({
                title: 'Oops',
                description: `Ocorreu um erro ao carregar seu historico de pesquisa.`,
            })
        }
        return;
    }
}

async function deleteHistory(id: string) {
    try {
        await $fetch('/api/search/history/' + id, {
            method: 'DELETE',
        })
        const index = historyResults.value.findIndex(history => history._id === id)
        if (index > -1) {
            historyResults.value.splice(index, 1);
        }
    } catch  {
        toast.add({
            title: 'Oops',
            description: `Ocorreu um erro ao excluir este termo do seu historico de pesquisa.`,
        })
    }
}

function closeSearchbar() {
    searchboxOpen.value = false;
    localSearch.value = "";
}

function saveHistory() {
    fireAndForget($fetch('/api/search', {
        method: "POST",
        body: { query: localSearch.value }
    }));
}

function onSubmit() {
    query.value.search = localSearch.value;
    saveHistory();
    navigateTo(`/busca?termo=${localSearch.value}`);
}

function redoSearch(query: string) {
    localSearch.value = query;
    onSubmit()
}
/**
 * Esse método apenas faz o hightlight da busca nos resultados locais
 * Uma busca baseada em texto é implementada quando o usuario aperta enter
 */
const handleInput = useDebounceFn(async (text: string) => {
    if (!text.trim() || text.length < 3) {
        return
    }
    Hightlight.clear()
    saveHistory()
    query.value.search = localSearch.value;
}, 300, { maxWait: 1000 })


watch(searchTerm, () => {
    if (searchTerm.value) {
        searchboxOpen.value = true;
        localSearch.value = searchTerm.value
    }
});

onClickOutside(target, closeSearchbar);
</script>

<style>
.site-search {
    display: flex;
    flex-direction: column;
}

.search-result__item {
    display: grid;
    grid-template-columns: 40px calc(100% - 80px) 40px;
}
</style>