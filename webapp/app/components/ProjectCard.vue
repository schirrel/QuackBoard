<template>
    <NuxtLink @click="handleClick" class="project-card__link" :to="`/project/${project._id}`">
        <article class="project-card relative border border-muted hover:border-primary rounded-xl bg-white overflow-hidden">
            <div class="project-card__header relative">
                <div class="flex justify-end gap-2 absolute! right-0 bottom-0 z-10  p-4">
                    <RoundedButton size="xs" variant="ghost" color="white" left-icon="i-lucide-star" />
                    <RoundedButton size="xs" variant="solid" color="white" left-icon="i-lucide-ellipsis" @click.stop.prevent="alert('oi')" />
                </div>
                <img 
                :src="image" :alt="`Imagem do projeto ${project.name}`" aria-hidden
                    class="project-image">
            </div>

            <div class="project-card__body p-6">
                <TextHeading class="project-card_title" level="3">{{ project.name }}</TextHeading>

                <span><strong class="text-muted">Cliente:</strong> {{ project.client }}</span>
                <hr class="my-4 bg-muted">
                <div class="flex flex-col gap-5">
                    <span class="flex align-center  gap-2">
                        <UIcon class="size-6" name="i-ci-calendar-event" />{{ DateUtils.dateFormatter(project.startDate) }}
                    </span>
                    <span class="flex align-center  gap-2">
                        <UIcon class="size-6" name="i-ci-calendar-check" /> {{ DateUtils.dateFormatter(project.endDate) }}
                    </span>
                </div>

            </div>
        </article>
    </NuxtLink>
</template>

<script setup lang="ts">
import DateUtils from '../utils/DateUtils'
type Project = {
    name: string,
    client: string,
    startDate: Date | string,
    endDate: Date | string,
    image: string
};
const props = defineProps<{ project: Project }>()

const image = computed(() => {
    return props.project.image ?? 'default-project-card-header.png'
})

function handleClick(event) {
    console.dir(event);
    console.dir(event.target);
    // if (event.target)
}
</script>


<style scoped>
.project-image {
    object-fit: cover;
    height: 232px;
    width: 346px
}

.project-card {
    width: 346px;
    height: fit-content;
    min-height: 430px;
}
.project-card__body {
    margin-top: 25px
}
/* .project-card_title {
    margin-bottom: 5px;
} */
</style>