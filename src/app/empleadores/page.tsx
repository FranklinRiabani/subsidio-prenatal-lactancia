export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { EmpleadoresTable } from './empleadores-table'

export default async function EmpleadoresPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_empleadores ORDER BY empleador_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Empleadores"
        description="Catálogo de empleadores registrados en el sistema SPL"
        count={data.length}
        downloadHref="/api/empleadores/download"
      />
      <EmpleadoresTable data={data} />
    </div>
  )
}
