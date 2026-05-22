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
  const tipo_carne = searchParams.get('tipo_carne')
  const supermercado_id = searchParams.get('supermercado_id')
  const asignacion_id = searchParams.get('asignacion_id')
  const limit = parseInt(searchParams.get('limit') ?? '100')
  const offset = parseInt(searchParams.get('offset') ?? '0')

  try {
    const pool = await getPool()
    const request = pool.request()
      .input('limit', sql.Int, limit)
      .input('offset', sql.Int, offset)

    const conditions: string[] = []
    if (ci) { request.input('ci', sql.NVarChar, `%${ci}%`); conditions.push('CAST(ci_beneficiaria AS NVARCHAR(MAX)) LIKE @ci') }
    if (tipo_carne) { request.input('tipo_carne', sql.NVarChar, tipo_carne); conditions.push('CAST(tipo_carne AS NVARCHAR(MAX)) = @tipo_carne') }
    if (supermercado_id) { request.input('supermercado_id', sql.Int, parseInt(supermercado_id)); conditions.push('supermercado_id = @supermercado_id') }
    if (asignacion_id) { request.input('asignacion_id', sql.Int, parseInt(asignacion_id)); conditions.push('asignacion_id = @asignacion_id') }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const { recordset } = await request.query(`
      SELECT * FROM spl_entregas_supermercado ${where}
      ORDER BY entrega_super_id
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `)
    return NextResponse.json({ system: 'SPL', data: recordset }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
