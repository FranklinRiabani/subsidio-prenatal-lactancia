export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { EntregasSupermercadoTable } from './entregas-supermercado-table'

export default async function EntregasSupermercadoPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_entregas_supermercado ORDER BY entrega_super_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Entregas Supermercado"
        description="Retiro de productos cárnicos en Hipermaxi, IC Norte y Fidalga"
        count={data.length}
        downloadHref="/api/entregas-supermercado/download"
      />
      <EntregasSupermercadoTable data={data} />
    </div>
  )
}
