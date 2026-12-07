import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export type DashboardMetaSchema = ValidatorOutput<ReturnType<typeof dashboardMetaSchema>>

export function dashboardMetaSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        dashboard_id: v.number(),
        name: v.string(),
        value: v.optional(v.string()),
    }))
}
