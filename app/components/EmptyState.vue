<template>
    <section class="empty-state bg-white">
        <TextHeading class="empty-state_title" level="2">{{props.title}}</TextHeading>
        <span class="text-gray-900">{{props.description}}</span>
        <UButton v-if="props.action" class="empty-state_action rounded-full text-white w-auto bg-purple-900" size="md" @click="emits('click')">
            <UIcon name="i-lucide-circle-plus" class="size-5" /> {{props.action}}
        </UButton>
    </section>
</template>

<script setup lang="ts">
const props = defineProps<{
    title: string,
    description: string,
    action?: string
}>()

const emits = defineEmits(['click']);

</script>

<style scoped>
.empty-state {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;
}

.empty-state_title {
    margin-bottom: 24px;
}

.empty-state_action {
    margin-top: 32px;
}
</style>