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
  const ci = searchParams.get('ci')
  const caja_id = searchParams.get('caja_id')
  const empleador_id = searchParams.get('empleador_id')
  const tipo_subsidio = searchParams.get('tipo_subsidio')
  const estado = searchParams.get('estado')
  const limit = parseInt(searchParams.get('limit') ?? '100')
  const offset = parseInt(searchParams.get('offset') ?? '0')

  try {
    const pool = await getPool()
    const request = pool.request()
      .input('limit', sql.Int, limit)
      .input('offset', sql.Int, offset)

    const conditions: string[] = []
    if (ci) { request.input('ci', sql.NVarChar, `%${ci}%`); conditions.push('CAST(ci_beneficiaria AS NVARCHAR(MAX)) LIKE @ci') }
    if (caja_id) { request.input('caja_id', sql.Int, parseInt(caja_id)); conditions.push('caja_id = @caja_id') }
    if (empleador_id) { request.input('empleador_id', sql.Int, parseInt(empleador_id)); conditions.push('empleador_id = @empleador_id') }
    if (tipo_subsidio) { request.input('tipo_subsidio', sql.NVarChar, tipo_subsidio); conditions.push('CAST(tipo_subsidio AS NVARCHAR(MAX)) = @tipo_subsidio') }
    if (estado) { request.input('estado', sql.NVarChar, estado); conditions.push('CAST(estado AS NVARCHAR(MAX)) = @estado') }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const { recordset } = await request.query(`
      SELECT * FROM spl_afiliaciones ${where}
      ORDER BY afiliacion_id
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `)
    return NextResponse.json({ system: 'SPL', data: recordset }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
