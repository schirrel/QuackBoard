<template>
    <h2 class="text-purple-900" :class="`heading-${level}`">
        <slot />
    </h2>
</template>

<script setup lang="ts">

defineProps<{level: number}>()

</script>

<style scoped>
.heading-2 {
    font-size: 24px;
    font-weight: 600;
}
</style>