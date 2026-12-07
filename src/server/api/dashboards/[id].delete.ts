import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import dashboardRepository from '#server/facades/dashboardRepository.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const dashboard = await dashboardRepository.findByIdOrFail(id)

    acl.authorize('delete', 'Dashboard', dashboard)

    await dashboardRepository.softDeleteById(id)

    return { success: true }
})
