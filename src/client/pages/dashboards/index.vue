<script setup lang="ts">
import * as v from 'valibot'
import { ref } from 'vue'
import { defineColumns, fetcher, toast, useFetchPagination } from '@sidekick-coder/zenith-kit/client'
import {
    PageSubtitle,
    PageTitle,
    ZAlert,
    ZBtn,
    ZDataTable,
    ZDialogForm,
    ZIcon,
} from '@sidekick-coder/zenith-kit/components'
import type { DashboardSchema } from '#shared/schemas/dashboardSchema.ts'

const { items, loading, load } = useFetchPagination<DashboardSchema>('/api/charts/dashboards')

const deletingItems = ref<number[]>([])

const schema = v.object({
    name: v.pipe(v.string(), v.minLength(1, $t('Name is required'))),
    description: v.optional(v.string()),
})

const fields = {
    name: {
        component: 'text-field' as const,
        label: $t('Name'),
    },
    description: {
        component: 'text-field' as const,
        label: $t('Description'),
    },
}

const columns = defineColumns<DashboardSchema>([
    {
        id: 'id',
        label: 'ID',
        field: 'id',
        class: 'w-16',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'description',
        label: $t('Description'),
        field: 'description',
    },
    { id: 'actions' },
])

async function createDashboard(payload: Record<string, any>) {
    const [error] = await fetcher.try('/api/charts/dashboards', {
        method: 'POST',
        data: payload,
    })

    if (error) {
        throw error
    }

    await load()
}

async function updateDashboard(id: number, payload: Record<string, any>) {
    const [error] = await fetcher.try(`/api/charts/dashboards/${id}`, {
        method: 'PATCH',
        data: payload,
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/charts/dashboards/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (error) {
        return
    }

    toast.success($t('Deleted successfully'))
    await load()
}
</script>

<template>
    <div class="mb-5 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Dashboards') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage your dashboards.') }}</PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <ZBtn
                variant="outline"
                :disabled="loading"
                :handler="load"
            >
                <ZIcon
                    name="RotateCcw"
                    :class="{ 'animate-spin': loading }"
                />
            </ZBtn>
            <ZDialogForm
                :schema="schema"
                :fields="fields"
                :handle="createDashboard"
                :title="$t('Add new dashboard')"
                :description="$t('Fill in the details below to create a new dashboard')"
                :toast-on-success="$t('Dashboard created successfully.')"
                @submit="load"
            >
                <ZBtn>{{ $t('Add new') }}</ZBtn>
            </ZDialogForm>
        </div>
    </div>

    <ZDataTable
        v-model:rows="items"
        v-model:loading="loading"
        :columns="columns"
        item-key="id"
    >
        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <ZBtn
                    variant="ghost"
                    size="sm"
                    :to="`/charts/dashboards/${row.id}`"
                >
                    <ZIcon name="eye" />
                </ZBtn>
                <ZDialogForm
                    :schema="schema"
                    :fields="fields"
                    :values="row"
                    :handle="payload => updateDashboard(row.id, payload)"
                    :title="$t('Edit dashboard')"
                    :description="$t('Update the dashboard details')"
                    :toast-on-success="$t('Dashboard updated successfully.')"
                    @submit="load"
                >
                    <ZBtn
                        variant="ghost"
                        size="sm"
                    >
                        <ZIcon name="pencil" />
                    </ZBtn>
                </ZDialogForm>

                <ZAlert
                    :loading="deletingItems.includes(row.id)"
                    :handler="() => destroy(row.id)"
                >
                    <ZBtn
                        variant="ghost"
                        size="sm"
                    >
                        <ZIcon name="trash" />
                    </ZBtn>
                </ZAlert>
            </div>
        </template>
    </ZDataTable>
</template>
