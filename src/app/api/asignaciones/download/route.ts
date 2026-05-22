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
      .query('SELECT * FROM spl_asignaciones_mensuales ORDER BY asignacion_id')

    const headers = ['asignacion_id', 'afiliacion_id', 'mes', 'gestion', 'monto_bs', 'monto_productos', 'monto_carnes', 'estado']
    const csv = [
      headers.join(','),
      ...recordset.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(',')),
    ].join('\n')

    return new NextResponse(csv, {
      headers: { ...CORS, 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename="spl_asignaciones_mensuales.csv"' },
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
