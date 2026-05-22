import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

export async function GET() {
  try {
    const pool = await getPool()
    const { recordset } = await pool.request()
      .query('SELECT * FROM spl_certificados_medicos ORDER BY certificado_id')

    const headers = ['certificado_id', 'afiliacion_id', 'fecha_emision', 'semana_gestacion', 'fecha_probable_parto', 'medico_responsable', 'estado']
    const csv = [
      headers.join(','),
      ...recordset.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(',')),
    ].join('\n')

    return new NextResponse(csv, {
      headers: { ...CORS, 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename="spl_certificados_medicos.csv"' },
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
