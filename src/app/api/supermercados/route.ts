import { NextRequest, NextResponse } from 'next/server'
import { getPool, sql } from '@/lib/db'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const cadena = searchParams.get('cadena')
  const municipio = searchParams.get('municipio')
  const estado = searchParams.get('estado')

  try {
    const pool = await getPool()
    const request = pool.request()

    const conditions: string[] = []
    if (cadena) { request.input('cadena', sql.NVarChar, `%${cadena}%`); conditions.push('CAST(cadena AS NVARCHAR(MAX)) LIKE @cadena') }
    if (municipio) { request.input('municipio', sql.NVarChar, `%${municipio}%`); conditions.push('CAST(municipio AS NVARCHAR(MAX)) LIKE @municipio') }
    if (estado) { request.input('estado', sql.NVarChar, estado); conditions.push('CAST(estado AS NVARCHAR(MAX)) = @estado') }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const { recordset } = await request.query(`
      SELECT * FROM spl_supermercados_autorizados ${where} ORDER BY supermercado_id
    `)
    return NextResponse.json({ system: 'SPL', data: recordset }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
