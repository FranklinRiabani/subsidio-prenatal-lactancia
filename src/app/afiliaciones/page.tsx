export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { AfiliacionesTable } from './afiliaciones-table'

export default async function AfiliacionesPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_afiliaciones ORDER BY afiliacion_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Afiliaciones"
        description="Registro de beneficiarias afiliadas al programa SPL"
        count={data.length}
        downloadHref="/api/afiliaciones/download"
      />
      <AfiliacionesTable data={data} />
    </div>
  )
}
