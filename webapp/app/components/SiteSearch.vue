<template>
    <section ref="searchbar" class="site-search z-10"
        :class="{'w-full shadow bg-white fixed! top-0 left-0 m-0 px-4 py-1 border border-purple-900 rounded-lg min-h-10 gap-4': searchboxOpen, 'w-auto': !searchboxOpen, 'rounded-none h-[80px] justify-center text-lg': isSearchPage }">
        <form class="flex q-auto" @submit.prevent="onSubmit">
            <UButton :color="searchboxOpen ? 'primary' : 'white'" icon="i-lucide-search" class="p-1" variant="link"
                size="sm" @click="buttonClicked" />
            <UInput v-if="searchboxOpen" v-model="localSearch" size="lg" variant="none"
                placeholder="Digite o nome do projeto..." class="w-full" />
        </form>
        <div v-if="searchboxOpen && !isSearchPage" class="w-full text-purple-900">
            <ol>
                <li v-for="search in recentSearch" :key="search._id"
                    class="search-result__item text-muted h-10 items-center w-full align-center  content-center"
                    @click="redoSearch(search.query)">
                    <UButton size="lg" variant="ghost" icon="i-material-symbols-light-history"
                        class="px-1  cursor-pointer" @click="() => redoSearch(search.query)"></UButton>
                    <span>{{ search.query }} </span>
                    <UButton size="lg" variant="ghost" icon="i-material-symbols-light-close-rounded"
                        class="px-1 cursor-pointer" @click.stop.prevent="() => deleteHistory(search._id)"></UButton>
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">

import { onClickOutside } from '@vueuse/core';
import { useTemplateRef } from 'vue';

const route = useRoute()
const store = useProjectStore();
const { query } = storeToRefs(store)


const toast = useToast()
const target = useTemplateRef('searchbar');
const localSearch = ref("")

const searchboxOpen = ref(false);
const recentSearch = ref<SearchHistory[]>([]);


const searchTerm =  computed(() => query.value.search);
const isSearchPage =  computed(() => {
    console.log(route)
    return route.path === '/busca';
});

async function buttonClicked() {
    if (!searchboxOpen.value) {
        searchboxOpen.value = true;
        try {
            const recents = await $fetch<SearchHistory[]>('/api/search/history')
            recentSearch.value = recents
        } catch (err) {
            console.log(err);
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
        const index = recentSearch.value.findIndex(history => history._id === id)
        console.log(index);
        if (index > -1) {
            recentSearch.value.splice(index, 1);
        }
    } catch (err) {
        console.log(err);
        toast.add({
            title: 'Oops',
            description: `Ocorreu um erro ao excluir este termo do seu historico de pesquisa.`,
        })
    }
}

function redoSearch(query: string) {
    console.log(query)
}

function closeSearchbar() {
    if (isSearchPage.value) {
        return;
    }
    searchboxOpen.value = false;
    localSearch.value = "";
}

function onSubmit() {
    fireAndForget($fetch('/api/search', {
        query: { text: localSearch.value }
    }));
    query.value.search  = localSearch.value;
    navigateTo(`/busca?termo=${localSearch.value}`);
}

watch(searchTerm, () => {
    if (searchTerm.value) {
        searchboxOpen.value = true;
        localSearch.value =  searchTerm.value
    }
});
watch(isSearchPage, () => {
    if (!isSearchPage.value) {
        searchboxOpen.value = false;
        localSearch.value = '';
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