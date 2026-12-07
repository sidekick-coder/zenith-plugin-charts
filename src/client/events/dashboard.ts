import { container, defineListener } from '@sidekick-coder/zenith-kit/client'
import DashboardWidgetRegistry from '#client/registry/DashboardWidgetRegistry.ts'
import WidgetTextDefinition from '#client/entities/WidgetTextDefinition.ts'

export default defineListener('plugins:loaded', () => {
    const registry = new DashboardWidgetRegistry()

    registry.register(new WidgetTextDefinition())
    container.set(DashboardWidgetRegistry, registry)
})
