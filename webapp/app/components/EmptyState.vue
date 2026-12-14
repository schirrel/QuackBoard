<template>
  <section class="empty-state h-full bg-white">
    <TextHeading data-testid="empty-state-title" class="empty-state_title" level="2">{{
      props.title
    }}</TextHeading>
    <span data-testid="empty-state-description" class="text-gray-900">{{ props.description }}</span>
    <RoundedButton
      v-if="props.action"
      data-testid="empty-state-action"
      class="empty-state_action"
      size="lg"
      :label="props.action"
      left-icon="i-lucide-circle-plus"
      @click="emits('click')"
    />
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  description: string
  action?: string
}>()

const emits = defineEmits(['click'])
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
