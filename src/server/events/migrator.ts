import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('migrator:registered', async ({ migrator }) => {
    migrator.addSource({
        id: 'charts',
        directory: path.resolve(import.meta.dirname, '..', 'migrations'),
    })
})
