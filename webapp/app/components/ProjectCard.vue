<script setup lang="ts">
import DateUtils from '../utils/DateUtils'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { PropType } from 'vue'

const emit = defineEmits(['refreshSearch'])

const store = useProjectStore()
const { query } = storeToRefs(store)
const Hightlight = useHighlight()
const element = useTemplateRef('projectName')

const confirm = useDeleteDialog()
const toast = useToast()

const props = defineProps({
  project: {
    required: true,
    type: Object as PropType<ProjectAggregation>
  }
})

const favorited = ref(props.project.favorited)

const image = computed(() => {
  return props.project.image || 'default-project-card-header.png'
})

const items = ref<DropdownMenuItem[][]>([
  [
    {
      label: 'Editar',
      icon: 'i-lucide-edit',
      color: 'primary',
      onSelect() {
        handleEdit()
      }
    }
  ],
  [
    {
      label: 'Remover',
      icon: 'i-ic-baseline-delete-outline',
      color: 'primary',
      onSelect() {
        handleDelete()
      }
    }
  ]
])

async function handleDelete() {
  const confirmed = await confirm({
    title: 'Remover projeto',
    description: 'Essa ação removerá definitivamente o projeto:',
    callout: props.project.name
  })

  if (confirmed) {
    try {
      await $fetch(`/api/project/${props.project._id}`, {
        method: 'DELETE'
      })
      await refreshNuxtData()
    } catch {
      toast.add({
        title: 'Oops',
        description: `Não foi possivel remover o projeto.`
      })
    }
  }
}
function handleEdit() {
  navigateTo(`/project/${props.project._id}`)
}

async function favorite() {
  try {
    await $fetch('/api/favorite/' + props.project._id, {
      method: 'POST'
    })
    favorited.value = !favorited.value
    await refreshNuxtData()
    emit('refreshSearch')
  } catch {
    toast.add({
      title: 'Oops',
      description: `Não foi possivel mudar a situação de favorito este projeto.`
    })
  }
}

watch(
  () => query.value.search,
  () => {
    Hightlight.apply(element, query.value.search || '', props.project.name)
  },
  {
    immediate: true
  }
)
</script>

<template>
  <!-- <NuxtLink @click="handleClick" class="project-card__link" :to="`/project/${project._id}`"> -->
  <article
    class="project-card relative border border-muted hover:border-primary rounded-xl bg-white overflow-hidden"
  >
    <div class="project-card__header relative">
      <div class="flex justify-end gap-2 absolute! right-0 bottom-0 z-10 p-4">
        <UButton
          variant="link"
          data-testid="project-favorite"
          class="rounded-full cursor-pointer text-xl icon-shadow"
          color="white"
          :class="favorited ? 'text-warning' : 'text-white'"
          @click="favorite"
        >
          <UIcon
            class="cursor-pointer size-5.5"
            :class="favorited ? 'text-warning' : 'text-white'"
            :name="
              favorited
                ? 'i-material-symbols-light-kid-star-sharp'
                : 'i-material-symbols-light-kid-star-outline-sharp'
            "
          />
        </UButton>
        <UDropdownMenu
          class=""
          data-testid="project-options-list"
          size="xl"
          arrow
          :items="items"
          :content="{
            align: 'end',
            side: 'bottom'
          }"
          :ui="{ content: 'project-card-actions w-48', arrow: 'fill-bg bg-red stroke-default' }"
        >
          <UButton
            data-testid="project-options"
            icon="i-lucide-ellipsis"
            variant="solid"
            class="project-card-options rounded-full cursor-pointer bg-white text-primary hover:bg-white hover:text-primary active:bg-white active:text-primary"
          />
        </UDropdownMenu>
      </div>
      <NuxtImg
        data-testid="project-img"
        :preload="{ fetchPriority: 'high' }"
        :src="image"
        width="344"
        height="232"
        :alt="`Imagem do projeto ${project.name}`"
        aria-hidden
        class="project-image"
      />
    </div>

    <div class="project-card__body p-6">
      <TextHeading data-testid="project-name" class="project-card_title" level="3">
        <span ref="projectName"> {{ project.name }} </span>
      </TextHeading>

      <span data-testid="project-client"
        ><strong class="text-muted">Cliente:</strong> {{ project.client }}</span
      >
      <hr class="my-4 bg-muted" />
      <div class="flex flex-col gap-5">
        <span class="flex align-center gap-2" data-testid="project-startDate">
          <UIcon class="size-6" name="i-ci-calendar-event" />{{
            DateUtils.dateFormatter(project.startDate)
          }}
        </span>
        <span class="flex align-center gap-2" data-testid="project-endDate">
          <UIcon class="size-6" name="i-ci-calendar-check" />
          {{ DateUtils.dateFormatter(project.endDate) }}
        </span>
      </div>
    </div>
  </article>
  <!-- </NuxtLink> -->
</template>

<style scoped>
.project-image {
  object-fit: cover;
  height: 232px;
  width: 346px;
}

.project-card {
  min-width: 346px;
  max-width: 346px;
  height: fit-content;
  min-height: 430px;
}

.project-card__body {
  margin-top: 25px;
}
.project-card-options {
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
}
.icon-shadow {
  display: inline-flex;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.5));
}
</style>
