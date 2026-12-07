import { DatabaseRepository2, MetadataQueryService } from '@sidekick-coder/zenith-kit/server'
import type { MetadataQueryPayload } from '@sidekick-coder/zenith-kit/server'
import { flatten, validator } from '@sidekick-coder/zenith-kit/shared'
import dashboardMetaRepository from '#server/facades/dashboardMetaRepository.ts'
import '#server/contracts/database.ts'

export interface DashboardRepositoryQueryOptions {
    id?: number | number[]
    search?: string
    show_deleted?: boolean
    metas?: MetadataQueryPayload
}

export default class DashboardRepository extends DatabaseRepository2<
    'charts__dashboards',
    'id',
    DashboardRepositoryQueryOptions
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: DashboardRepository['db']) {
        super(db, 'charts__dashboards', 'id')
    }

    public query(payload: DashboardRepositoryQueryOptions = {}) {
        let qb = super.query(payload)

        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            search: v.optional(v.string()),
            show_deleted: v.optional(v.boolean()),
            metas: v.optional(v.record(v.string(), v.any())),
        }))

        if (!options.show_deleted) {
            qb = qb.where('deleted_at', 'is', null)
        }

        if (options.search) {
            qb = qb.where('name', 'like', `%${options.search}%`)
        }

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options.metas) {
            qb = new MetadataQueryService(
                options.metas,
                'charts__dashboard_metas',
                'dashboard_id',
            ).apply(qb)
        }

        return qb
    }

    public softDeleteById(id: number) {
        return this.updateById(id, { deleted_at: new Date().toISOString() })
    }

    public async setMetas(dashboardId: number, payload: Record<string, any>) {
        const record = flatten(payload)

        Object.keys(record).forEach(key => {
            if (typeof record[key] === 'number') {
                record[key] = `number:${record[key]}`
            }
        })

        const metas = Object.entries(record).map(([name, value]) => ({
            dashboard_id: dashboardId,
            name,
            value,
        }))

        if (metas.length > 0) {
            await dashboardMetaRepository.createMany(metas)
        }

        return payload
    }
}
