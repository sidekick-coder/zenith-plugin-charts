import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import '#server/contracts/database.ts'

export interface DashboardMetaRepositoryQueryOptions {
    id?: number | number[]
    dashboard_id?: number | number[]
}

export default class DashboardMetaRepository extends DatabaseRepository2<
    'charts__dashboard_metas',
    'id',
    DashboardMetaRepositoryQueryOptions
> {
    constructor(db: DashboardMetaRepository['db']) {
        super(db, 'charts__dashboard_metas', 'id')
    }

    public query(payload: DashboardMetaRepositoryQueryOptions = {}) {
        let qb = super.query(payload)

        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            dashboard_id: v.optional(v.extras.array(v.number()), []),
        }))

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options.dashboard_id.length) {
            qb = qb.where('dashboard_id', 'in', options.dashboard_id)
        }

        return qb
    }
}
