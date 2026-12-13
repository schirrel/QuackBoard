<template>
    <UButton 
        :label="label"
        :disabled="disabled"
        :leading-icon="leftIcon" :trailing-icon="rightIcon" :variant="variant"
        :size="size"
        :type="type"
        class="rounded-full cursor-pointer flex algin-center justify-center items-center" 
        :class="customClass"
        :to="link"
        :color="color" @click="emits('click')">
        <slot name="default" />
    </UButton>
</template>

<script setup lang="ts">
const emits = defineEmits(['click']);
const slots = useSlots();

const props = defineProps({
    disabled: {
        type: Boolean,
        default() {
            return false
        }
    },
    label: {
        type: String,
        default() {
            return null
        }
    },
    rightIcon: {
        type: String,
        default() {
            return null
        }
    },
    leftIcon: {
        type: String,
        default() {
            return null
        }
    },
    color: {
        type: String,
        default() {
            return 'primary'
        }
    },
    size: {
        type: String, 
        default() {
            return 'md'
        },
    },
    link: {
        type: String, 
        default() {
            return null;
        },
    },
    type: {
        type: String, 
        default() {
            return 'button'
        },
        validator(value) {
            return ["reset" , "submit" , "button"].includes(value)
        }
    },
    variant: {
        default() {
            return 'solid'
        },
        validator(value) {
            return ['solid', 'outline', "ghost"].includes(value)
        }
    }
})

const isIconOnly = computed(() => {
    return !props.label && !slots?.default?.()?.[0]
})

const customClass = computed(() => {
    let cssClass = 'button-base ';
    if (['lg', 'xl'].includes(props.size)) {
        cssClass+=' font-xl';
    }
    if (['sm', 'md'].includes(props.size)) {
        cssClass+=' font-md button-sm ';
    }
    if (['xs'].includes(props.size)) {
        cssClass+=' font-xs button-xs ';
    }
    if (props.color === 'white'){        
        if (props.variant === 'solid'){        
            console.log("variant", props.variant)
            cssClass+=' bg-white text-primary hover:bg-white hover:text-primary active:bg-white active:text-primary ';
        } else  if (props.variant === 'ghost'){        
            cssClass+=' text-white font-bold';
        }
    }
    if (isIconOnly.value) {
        cssClass +=" button--icon-only"
    }
    return cssClass
})
</script>

<style scoped>
.button-base {
    padding-inline: 32px;
    padding-block: 15px;
}
.button-sm {
    padding-block: 9px;
}
.button-xs, 
.button--icon-only {
    padding-inline: 9px;
    padding-block: 9px;
}
.font-md {
    font-size: 16px;
}       

.font-xl {
    font-size: 22px;
}
</style>