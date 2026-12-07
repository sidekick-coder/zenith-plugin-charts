import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    menu.add({
        label: $t('Dashboards'),
        icon: 'LayoutDashboard',
        group: $t('charts'),
        layout: 'admin',
        to: '/charts/dashboards',
    })
})
