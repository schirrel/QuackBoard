<template>
    <section class="empty-state bg-white">
        <h2 class="empty-state_title font-bold text-purple-900 ">{{props.title}}</h2>
        <span class="text-gray-900">{{props.description}}</span>
        <UButton v-if="props.action" @click="emits('click')" class="empty-state_action rounded-full text-highlighted w-auto bg-purple-900">
            <UIcon name="i-lucide-circle-plus" class="size-5" /> {{props.action}}
        </UButton>
    </section>
</template>

<script setup lang="ts">
import { defineProps , defineEmits} from 'vue';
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