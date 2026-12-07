import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { dashboardSchema } from '#shared/schemas/dashboardSchema.ts'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, body }) => {
    const { metas, ...payload } = validator.validate(body, v => v.intersect([
        dashboardSchema.create,
        v.object({ metas: v.optional(v.record(v.string(), v.any())) }),
    ]))

    acl.authorize('create', 'Dashboard')

    const dashboard = await dashboardRepository.create(payload)

    if (metas) {
        await dashboardRepository.setMetas(dashboard.id, metas)
    }

    return dashboard
})
