import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { dashboardSchema } from '#shared/schemas/dashboardSchema.ts'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, body, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, dashboardSchema.update)
    const dashboard = await dashboardRepository.findByIdOrFail(id)

    acl.authorize('update', 'Dashboard', dashboard)

    await dashboardRepository.updateById(id, payload)

    return dashboardRepository.findByIdOrFail(id)
})
