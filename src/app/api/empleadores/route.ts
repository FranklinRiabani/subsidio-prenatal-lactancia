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
  const tipo = searchParams.get('tipo')
  const municipio = searchParams.get('municipio')
  const limit = parseInt(searchParams.get('limit') ?? '100')
  const offset = parseInt(searchParams.get('offset') ?? '0')

  try {
    const pool = await getPool()
    const request = pool.request()
      .input('limit', sql.Int, limit)
      .input('offset', sql.Int, offset)

    const conditions: string[] = []
    if (tipo) { request.input('tipo', sql.NVarChar, tipo); conditions.push('CAST(tipo AS NVARCHAR(MAX)) = @tipo') }
    if (municipio) { request.input('municipio', sql.NVarChar, `%${municipio}%`); conditions.push('CAST(municipio AS NVARCHAR(MAX)) LIKE @municipio') }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
    const { recordset } = await request.query(`
      SELECT * FROM spl_empleadores ${where}
      ORDER BY empleador_id
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `)
    return NextResponse.json({ system: 'SPL', data: recordset }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
