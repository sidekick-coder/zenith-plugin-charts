<script setup lang="ts">
import { onMounted, shallowRef  } from 'vue'
import type { PropType } from 'vue'
import type { DashboardWidgetAction } from '#client/entities/DashboardWidgetDefinition.ts'

const props = defineProps({
    action: {
        type: Object as PropType<DashboardWidgetAction>,
        required: true
    }
})

const comp = shallowRef<any>()

async function load(){
    const c = await props.action.component()

    if (!c) return

    comp.value = c
}

onMounted(load)
</script>
<template>
    <component
        :is="comp"
        v-if="comp"
        v-bind="props.action.props"
    />
</template>
