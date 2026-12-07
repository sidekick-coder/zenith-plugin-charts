import path from 'node:path'
import { emmitter } from '@sidekick-coder/zenith-kit/server'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'charts',
        directory: path.resolve(import.meta.dirname, 'events'),
    })

    // emmitter.on('router:registered', ({ router }) => router.addSource({
    //     id: 'my-plugin',
    //     prefix: '/api/myfrefix',
    //     directory: path.resolve(import.meta.dirname, 'api'),
    // }))

    // emmitter.on('cli:registered', ({ cli }) => cli.addSource({
    //     directory: path.resolve(import.meta.dirname, 'commands'),
    // }))
    //
    // emmitter.on('seeder:registered', ({ seeder }) => seeder.addSource({
    //     id: 'my-plugin',
    //     directory: path.resolve(import.meta.dirname, 'seeders'),
    // }))
})

