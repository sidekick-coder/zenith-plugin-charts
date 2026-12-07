import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        id: 'charts',
        prefix: '/api/charts',
        directory: path.resolve(import.meta.dirname, '..', 'api'),
    })
})
