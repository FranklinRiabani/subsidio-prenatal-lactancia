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

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    const pool = await getPool()
    const { recordset } = await pool.request()
      .input('id', sql.Int, parseInt(id))
      .query('SELECT * FROM spl_entregas_supermercado WHERE entrega_super_id = @id')
    if (!recordset[0]) return NextResponse.json({ error: 'Not found' }, { status: 404, headers: CORS })
    return NextResponse.json({ system: 'SPL', data: recordset[0] }, { headers: CORS })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error interno'
    return NextResponse.json({ error: msg }, { status: 500, headers: CORS })
  }
}
