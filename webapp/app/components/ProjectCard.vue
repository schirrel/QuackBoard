<template>
    <!-- <NuxtLink @click="handleClick" class="project-card__link" :to="`/project/${project._id}`"> -->
    <article class="project-card relative border border-muted hover:border-primary rounded-xl bg-white overflow-hidden">
        <div class="project-card__header relative">
            <div class="flex justify-end gap-2 absolute! right-0 bottom-0 z-10  p-4">
                <UButton variant="link"
                    :icon="favorited ? 'i-material-symbols-light-kid-star-sharp' : 'i-material-symbols-light-kid-star-outline-sharp'"
                    class="rounded-full cursor-pointer text-xl" color="white"
                    :class="favorited ? 'text-warning' : 'text-white'" @click="favorite" />
                <UDropdownMenu size="xl" arrow :items="items" :content="{
                    align: 'end',
                    side: 'bottom'
                }" :ui="{ content: 'w-48', arrow: 'fill-bg bg-red stroke-default' }">
                    <UButton icon="i-lucide-ellipsis" variant="solid"
                        class="rounded-full cursor-pointer bg-white text-primary hover:bg-white hover:text-primary active:bg-white active:text-primary" />
                </UDropdownMenu>
            </div>
            <img :src="image" width="344" height="232" :alt="`Imagem do projeto ${project.name}`" aria-hidden class="project-image">
        </div>

        <div class="project-card__body p-6">
            <TextHeading class="project-card_title" level="3">
                <span v-html="projectName"></span>
            </TextHeading>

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
    <!-- </NuxtLink> -->
</template>

<script setup lang="ts">
import DateUtils from '../utils/DateUtils'
import type { DropdownMenuItem } from '@nuxt/ui'

const store = useProjectStore();
const { query } = storeToRefs(store)

const confirm = useDeleteDialog()
const toast = useToast()

const props = defineProps<{ project: ProjectDTO }>()

const favorited = ref(props.project.favorited);

const projectName = computed(() => {
    if (!query.value.search) {
        return props.project.name;
    }

    const name = props.project.name!; // .toLowerCase();
    const search = query.value.search; //.toLocaleLowerCase();
    
    const startHightlight = name.indexOf(search);
    if (startHightlight > -1) {
        const stringparts =  name.split(search);
        const first = stringparts.shift();
        return `${first}<span class="hightlight">${search}</span>${stringparts.join('')}`;
    }
    return props.project.name;
})

const image = computed(() => {
    return props.project.image ?? 'default-project-card-header.png'
})

const handleDelete = async () => {
    const confirmed = await confirm({
        title: 'Remover projeto',
        description: 'Essa ação removerá definitivamente o projeto:',
        callout: props.project.name
    })

    if (confirmed) {
        try {
            $fetch('/api/project/' + props.project._id, {
                method: 'DELETE'
            })
            store.fetchProjects();
        } catch (err) {
            console.log(err);
            toast.add({
                title: 'Oops',
                description: `Não foi possivel remover o projeto.`,
            })
        }
    }
}

const items = ref<DropdownMenuItem[][]>([
    [{
        label: 'Editar',
        icon: 'i-lucide-edit',
        color: 'primary',
        onSelect() {
           navigateTo(`/project/${props.project._id}`)
        }
    }],
    [{
        label: 'Remover',
        icon: 'i-ic-baseline-delete-outline',
        color: 'primary',
        onSelect() {
            handleDelete();
        }
    }]
])

function favorite() {
    try {
        $fetch('/api/favorite/' + props.project._id, {
            method: 'POST'
        })
        favorited.value = !favorited.value;
    } catch (err) {

        console.log(err);
        toast.add({
            title: 'Oops',
            description: `Não foi possivel mudar a situação de favorito este projeto.`,
        })
    }
}
</script>


<style scoped>
.project-image {
    object-fit: cover;
    height: 232px;
    width: 346px
}

.project-card {
    min-width: 346px;
    max-width: 346px;
    height: fit-content;
    min-height: 430px;
}

.project-card__body {
    margin-top: 25px
}
</style>