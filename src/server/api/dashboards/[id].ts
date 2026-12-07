import { defineAuthHandler, loadMetas } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import dashboardMetaRepository from '#server/facades/dashboardMetaRepository.ts'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, params, query }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(query, v => v.object({ with: v.optional(v.extras.url.array(v.picklist(['metas']))) }))

    const dashboard = await dashboardRepository.findByIdOrFail(id)

    acl.authorize('read', 'Dashboard', dashboard)

    if (payload.with?.includes('metas')) {
        await loadMetas(dashboard, {
            findMany: (ids: number[]) => dashboardMetaRepository.findMany({ dashboard_id: ids }),
            entityIdKey: 'id',
            foreignKey: 'dashboard_id',
        })
    }

    return dashboard
})
