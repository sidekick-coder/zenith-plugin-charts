<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
    Dashboard,
    DashboardWidgetData,
    fetcher,
    provideDashboard,
} from '@sidekick-coder/zenith-kit/client'
import {
    DashboardAddWidgetDrawer,
    DashboardBody,
    PageSubtitle,
    PageTitle,
    ZBtn,
    ZIcon,
} from '@sidekick-coder/zenith-kit/components'
import type { DashboardSchema } from '#shared/schemas/dashboardSchema.ts'

const route = useRoute()
const dashboardId = route.params.id as string
const dashboard = ref(new Dashboard())
const body = ref<InstanceType<typeof DashboardBody>>()
const loading = ref(false)
const saving = ref(false)
const metas = ref<Record<string, any>>({})

provideDashboard(dashboard)

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<DashboardSchema>(`/api/charts/dashboards/${dashboardId}`, { query: { with: 'metas' } })

    if (error) {
        loading.value = false
        return
    }

    metas.value = response.metas || {}

    const widgets = (response.metas?.widgets || []).map(widget => new DashboardWidgetData(widget))

    dashboard.value
        .setName(response.name)
        .setDescription(response.description || '')
        .setWidgets(widgets)

    await new Promise(resolve => setTimeout(resolve, 500))
    loading.value = false
}

async function save() {
    saving.value = true

    const widgets = dashboard.value.widgets.map(widget => ({
        id: widget.id,
        name: widget.name,
        definition_id: widget.definition_id,
        x: widget.x,
        y: widget.y,
        columns: widget.columns,
        rows: widget.rows,
        options: widget.options,
    }))

    const [error] = await fetcher.try(`/api/charts/dashboards/${dashboardId}/metas`, {
        method: 'PUT',
        data: {
            ...metas.value,
            widgets,
        },
    })

    if (error) {
        saving.value = false
        return
    }

    await load()
    saving.value = false
}

function loadBody() {
    if (!body.value?.$el) {
        return
    }

    dashboard.value.setContainerWidth((body.value.$el as HTMLElement).offsetWidth)
}

onMounted(load)
onMounted(loadBody)
</script>

<template>
    <div class="mb-6 flex items-center">
        <div class="flex-1">
            <PageTitle>{{ dashboard.name || $t('Loading...') }}</PageTitle>
            <PageSubtitle v-if="dashboard.description">
                {{ dashboard.description }}
            </PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <DashboardAddWidgetDrawer>
                <ZBtn
                    variant="outline"
                    :disabled="loading"
                >
                    <ZIcon name="Plus" />
                    {{ $t('Add widget') }}
                </ZBtn>
            </DashboardAddWidgetDrawer>
            <ZBtn
                variant="outline"
                size="icon"
                :disabled="loading"
                @click="load"
            >
                <ZIcon
                    name="RotateCcw"
                    :class="{ 'animate-spin': loading }"
                />
            </ZBtn>
            <ZBtn
                :loading="saving"
                :disabled="loading"
                @click="save"
            >
                {{ $t('Save') }}
            </ZBtn>
        </div>
    </div>

    <DashboardBody
        v-if="!loading"
        ref="body"
        :widgets="dashboard.widgets"
    />
</template>
