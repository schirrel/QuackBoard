<template>
    <SiteHeader />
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

.main_container {
    padding: 60px 42px;
    position: relative;
    min-height: calc(100dvh - (82px + 120px));
    /* 80px header height + 2px border (top, bottom) + 60px padding top + 60 padding bottom */
    display: flex;
}
</style>