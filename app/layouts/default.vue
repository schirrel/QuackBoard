<template>
    <header>
        <div class="main-header">
            <DuckLogo />
            <h1 class="header_title">Gerenciador de Projetos</h1>
        </div>
        <div class="search-form">
            <UIcon name="i-lucide-search" class="size-5 ml-auto" />
        </div>


    </header>
    <main class="main_container">
         <slot />
    </main>
</template>

<!-- <script setup lang="ts">
import '~/assets/css/reset.css'
</script> -->
<style>
body {
    background: #F4F2FF
}

header {
    height: 80px;
    background: #1C1930;
    color: #FFFFFF;
    border: 1px solid #000000;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    width: 100%;
    display: grid;
    grid-template-columns: auto 40px;
    align-items: center;
    max-width: 100%;
}

.main-header {
    display: flex;
    place-items: center;
    place-content: center;
    gap: 12px;
}

.header_title {
    font-size: 18px;
    font-weight: 400;
    max-width: 110px;
}

.main_container {
    padding: 60px 42px;
    position: relative;
    min-height: calc(100dvh - (82px + 120px));
    /* 80px header height + 2px border (top, bottom) + 60px padding top + 60 padding bottom */
    display: flex;
}
</style>