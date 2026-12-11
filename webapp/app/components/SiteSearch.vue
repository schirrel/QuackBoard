<template>
    <section ref="searchbar" class="site-search"
        :class="{ 'w-full shadow bg-white fixed! top-0 left-0 m-0 px-4 py-1 border border-purple-900 rounded-lg min-h-10': searchboxOpen }">
        <form class="flex">
            <UButton :color="searchboxOpen ? 'primary' : 'white'" icon="i-lucide-search" class="p-1" variant="link"
                size="sm" @click="buttonClicked" />
            <UInput v-if="searchboxOpen" size="lg" variant="none" placeholder="Digite o nome do projeto..."
                class="w-full" />
        </form>
        <div v-if="searchboxOpen" class="w-full text-purple-900">
            <ol>
                <li v-for="project in results" class="capitalize flex space-between h-10 items-center"
                    :key="project._id">{{ project.name }} <UButton color="muted" size="sm" variant="ghost">x</UButton>
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">

import { onClickOutside } from '@vueuse/core';
import { useTemplateRef } from 'vue';

const target = useTemplateRef('searchbar');
const searchboxOpen = ref(false);
const results = ref([{
    id: 1,
    name: "project 1"
}, {
    id: 2,
    name: "Project 2"
}])

function buttonClicked() {
    if (!searchboxOpen.value) {
        searchboxOpen.value = true;
        return;
    }
}

function closeSearchbar() {
    searchboxOpen.value = false;
} 



onClickOutside(target, closeSearchbar)
</script>

<style>
.site-search {
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    gap: 14px;

}
</style>