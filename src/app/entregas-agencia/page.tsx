export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { EntregasAgenciaTable } from './entregas-agencia-table'

export default async function EntregasAgenciaPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_entregas_agencia ORDER BY entrega_ag_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Entregas Agencia"
        description="Entregas de productos nutricionales vía Agencia Distribuidora SEDEM"
        count={data.length}
        downloadHref="/api/entregas-agencia/download"
      />
      <EntregasAgenciaTable data={data} />
    </div>
  )
}
