<script setup lang="ts">
import { formFieldInjectionKey } from '#ui/composables/useFormField';
import { parseDate, type CalendarDate } from '@internationalized/date';

type DatePickerModel = CalendarDate | null;

const model = defineModel<string, string, DatePickerModel, DatePickerModel>({
	get(v) {
		return v ? parseDate(v) : null;
	},
	set(v) {
		return v?.toString() || '';
	}
});

const inputDate = useTemplateRef('inputDate');

const formField = inject(formFieldInjectionKey, undefined);
const { emitFormBlur } = useFormField();
provide(formFieldInjectionKey, formField);

const open = ref(false);

function handleSelectDate() {
	open.value = false;
	emitFormBlur();
}


</script>

<template>
  <UInputDate ref="inputDate" v-model="model">
    <template #trailing>
      <UPopover :reference="inputDate?.inputsRef[3]?.$el">
        <UButton
          color="neutral"
          variant="link"
          size="sm"
          icon="i-lucide-calendar"
          aria-label="Select a date"
          class="px-0"
        />

        <template #content>
          <UCalendar v-model="model" class="p-2"  @update:model-value="handleSelectDate()" />
        </template>
      </UPopover>
    </template>
  </UInputDate>
</template>
