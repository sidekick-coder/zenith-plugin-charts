import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { loadMetas } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import dashboardMetaRepository from '#server/facades/dashboardMetaRepository.ts'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, query }) => {
    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({
            search: v.optional(v.string()),
            with: v.optional(v.extras.url.array(v.picklist(['metas']))),
            metas: v.optional(v.any()),
        }),
    ]))

    acl.authorize('list', 'Dashboard', payload)

    const pagination = await dashboardRepository.paginate(payload)

    if (payload.with?.includes('metas')) {
        await loadMetas(pagination.items, {
            findMany: (ids: number[]) => dashboardMetaRepository.findMany({ dashboard_id: ids }),
            entityIdKey: 'id',
            foreignKey: 'dashboard_id',
        })
    }

    return pagination
})
