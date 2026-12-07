import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'

const table = 'charts__dashboard_metas'
const legacyTable = 'dashboard_metas'
const migration = '2026_06_27_15_59_create_table_dashboard_metas'

export default defineMigration({
    async up(db) {
        const migrations = await migrator.list()
        const legacy = migrations.find((item) => item.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${legacyTable} to ${table}`)

            await db.schema.alterTable(legacyTable)
                .renameTo(table)
                .execute()

            return
        }

        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('dashboard_id', 'integer', col => col.notNull()
                .references('charts__dashboards.id')
                .onDelete('cascade')
            )
            .addColumn('name', 'varchar', col => col.notNull())
            .addColumn('value', 'text')
            .execute()
    },
    async down(db) {
        const migrations = await migrator.list()
        const legacy = migrations.find((item) => item.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${table} to ${legacyTable}`)

            await db.schema.alterTable(table)
                .renameTo(legacyTable)
                .execute()

            return
        }

        await db.schema.dropTable(table).execute()
    },
})
