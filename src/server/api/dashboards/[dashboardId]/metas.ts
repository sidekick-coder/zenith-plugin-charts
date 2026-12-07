import { defineAuthHandler, loadMetas } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import dashboardMetaRepository from '#server/facades/dashboardMetaRepository.ts'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const dashboardId = validator.validate(params.dashboardId, v => v.extras.number())
    const dashboard = await dashboardRepository.findByIdOrFail(dashboardId)

    acl.authorize('read', 'Dashboard', dashboard)

    await loadMetas(dashboard, {
        findMany: (ids: number[]) => dashboardMetaRepository.findMany({ dashboard_id: ids }),
        entityIdKey: 'id',
        foreignKey: 'dashboard_id',
    })

    return dashboard.metas
})
