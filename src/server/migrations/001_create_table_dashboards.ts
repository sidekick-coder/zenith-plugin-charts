import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
import { sql } from 'kysely'

const table = 'charts__dashboards'
const legacyTable = 'dashboards'
const migration = '2026_06_27_15_58_create_table_dashboards'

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
            .ifNotExists()
            .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
            .addColumn('name', 'varchar', col => col.notNull())
            .addColumn('description', 'text')
            .addColumn('created_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
            .addColumn('updated_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
            .addColumn('deleted_at', 'timestamp')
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
