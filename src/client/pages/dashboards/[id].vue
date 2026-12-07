<script setup lang="ts">
import { useRoute } from 'vue-router'
import DashboardPage from '#client/components/DashboardPage.vue'

const route = useRoute()
</script>

<template>
    <DashboardPage :dashboard-id="route.params.id as string" />
</template>
