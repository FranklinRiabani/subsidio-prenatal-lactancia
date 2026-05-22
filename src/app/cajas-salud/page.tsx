export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { CajasSaludTable } from './cajas-salud-table'

export default async function CajasSaludPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_cajas_salud ORDER BY caja_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Cajas de Salud"
        description="Cajas de salud autorizadas para el programa SPL"
        count={data.length}
      />
      <CajasSaludTable data={data} />
    </div>
  )
}
