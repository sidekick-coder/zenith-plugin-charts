import { authGuard, defineListener } from '@sidekick-coder/zenith-kit/client'
import type { DefineComponent } from 'vue'
import { defineAsyncComponent, h } from 'vue'
import Root from '#client/Root.vue'

export default defineListener('router:registered', ({ router }) => {
    const files = import.meta.glob<DefineComponent>('../pages/**/*.vue')
    const pages: Record<string, any> = {}

    for (const [path, mod] of Object.entries(files)) {
        const slot = defineAsyncComponent(() => mod())

        pages[path] = h(Root, {}, { default: () => h(slot) })
    }

    router.addSource({
        files: pages,
        strip: ['pages'],
        prefix: '/charts',
        layout: 'admin',
        guards: [authGuard],
    })
})
