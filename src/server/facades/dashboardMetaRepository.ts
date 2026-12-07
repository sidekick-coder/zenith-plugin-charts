import { database } from '@sidekick-coder/zenith-kit/server'
import DashboardMetaRepository from '#server/repositories/DashboardMetaRepository.ts'

const dashboardMetaRepository = new DashboardMetaRepository(database)

export default dashboardMetaRepository
