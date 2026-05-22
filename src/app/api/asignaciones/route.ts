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
  const estado = searchParams.get('estado')
  const gestion = searchParams.get('gestion')
  const mes = searchParams.get('mes')
  const afiliacion_id = searchParams.get('afiliacion_id')
  const limit = parseInt(searchParams.get('limit') ?? '100')
  const offset = parseInt(searchParams.get('offset') ?? '0')

  try {
    const pool = await getPool()
    const request = pool.request()
      .input('limit', sql.Int, limit)
      .input('offset', sql.Int, offset)

    const conditions: string[] = []
    if (estado) { request.input('estado', sql.NVarChar, estado); conditions.push('CAST(estado AS NVARCHAR(MAX)) = @estado') }
    if (gestion) { request.input('gestion', sql.Int, parseInt(gestion)); conditions.push('gestion = @gestion') }
    if (mes) { request.input('mes', sql.Int, parseInt(mes)); conditions.push('mes = @mes') }
    if (afiliacion_id) { request.input('afiliacion_id', sql.Int, parseInt(afiliacion_id)); conditions.push('afiliacion_id = @afiliacion_id') }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const { recordset } = await request.query(`
      SELECT * FROM spl_asignaciones_mensuales ${where}
      ORDER BY asignacion_id
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `)
    return NextResponse.json({ system: 'SPL', data: recordset }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
