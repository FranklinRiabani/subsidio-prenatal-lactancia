export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { AsignacionesTable } from './asignaciones-table'

export default async function AsignacionesPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_asignaciones_mensuales ORDER BY asignacion_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Asignaciones Mensuales"
        description="Asignaciones económicas mensuales por beneficiaria"
        count={data.length}
        downloadHref="/api/asignaciones/download"
      />
      <AsignacionesTable data={data} />
    </div>
  )
}
