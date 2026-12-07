import { container } from '@sidekick-coder/zenith-kit/client'
import DashboardWidgetRegistry from '#client/registry/DashboardWidgetRegistry.ts'

const dashboardRegistry = container.proxy<DashboardWidgetRegistry>(DashboardWidgetRegistry)

export default dashboardRegistry
