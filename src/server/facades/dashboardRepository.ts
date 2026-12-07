import { database } from '@sidekick-coder/zenith-kit/server'
import DashboardRepository from '#server/repositories/DashboardRepository.ts'

const dashboardRepository = new DashboardRepository(database)

export default dashboardRepository
