export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { SupermercadosTable } from './supermercados-table'

export default async function SupermercadosPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_supermercados_autorizados ORDER BY supermercado_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Supermercados Autorizados"
        description="Puntos de retiro de productos cárnicos: Hipermaxi, IC Norte y Fidalga"
        count={data.length}
      />
      <SupermercadosTable data={data} />
    </div>
  )
}
