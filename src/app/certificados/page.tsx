export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { PageHeader } from '@/components/layout/page-header'
import { CertificadosTable } from './certificados-table'

export default async function CertificadosPage() {
  const pool = await getPool()
  const { recordset: data } = await pool.request()
    .query('SELECT * FROM spl_certificados_medicos ORDER BY certificado_id')
  return (
    <div className="p-8 space-y-6">
      <PageHeader
        title="Certificados Médicos"
        description="Certificados médicos de gestación y lactancia"
        count={data.length}
        downloadHref="/api/certificados/download"
      />
      <CertificadosTable data={data} />
    </div>
  )
}
