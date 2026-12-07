import type { DashboardMetaSchema } from '#shared/schemas/dashboardMetaSchema.ts'
import type { DashboardSchema } from '#shared/schemas/dashboardSchema.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface DatabaseContract {
        charts__dashboards: DashboardSchema
        charts__dashboard_metas: DashboardMetaSchema
    }
}
