import { NextResponse } from 'next/server'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

export async function GET() {
  const schema = {
    system: 'SPL',
    version: '1.0',
    tables: [
      {
        name: 'spl_afiliaciones',
        endpoint: '/api/afiliaciones',
        columns: ['afiliacion_id', 'ci_beneficiaria', 'empleador_id', 'caja_id', 'fecha_afiliacion', 'nro_matricula', 'tipo_subsidio', 'estado'],
        filters: ['ci', 'caja_id', 'empleador_id', 'tipo_subsidio', 'estado'],
        download: '/api/afiliaciones/download',
      },
      {
        name: 'spl_certificados_medicos',
        endpoint: '/api/certificados',
        columns: ['certificado_id', 'afiliacion_id', 'fecha_emision', 'semana_gestacion', 'fecha_probable_parto', 'medico_responsable', 'estado'],
        filters: ['estado', 'afiliacion_id'],
        download: '/api/certificados/download',
      },
      {
        name: 'spl_asignaciones_mensuales',
        endpoint: '/api/asignaciones',
        columns: ['asignacion_id', 'afiliacion_id', 'mes', 'gestion', 'monto_bs', 'monto_productos', 'monto_carnes', 'estado'],
        filters: ['estado', 'gestion', 'mes', 'afiliacion_id'],
        download: '/api/asignaciones/download',
      },
      {
        name: 'spl_entregas_agencia',
        endpoint: '/api/entregas-agencia',
        columns: ['entrega_ag_id', 'asignacion_id', 'ci_beneficiaria', 'fecha_entrega', 'productos', 'lote', 'peso_kg', 'punto_entrega'],
        filters: ['ci', 'asignacion_id'],
        download: '/api/entregas-agencia/download',
      },
      {
        name: 'spl_entregas_supermercado',
        endpoint: '/api/entregas-supermercado',
        columns: ['entrega_super_id', 'asignacion_id', 'ci_beneficiaria', 'supermercado_id', 'fecha_retiro', 'tipo_carne', 'cantidad_kg', 'monto_bs'],
        filters: ['ci', 'tipo_carne', 'supermercado_id', 'asignacion_id'],
        download: '/api/entregas-supermercado/download',
      },
      {
        name: 'spl_empleadores',
        endpoint: '/api/empleadores',
        columns: ['empleador_id', 'nit', 'razon_social', 'tipo', 'nro_patronal', 'municipio'],
        filters: ['tipo', 'municipio'],
        download: '/api/empleadores/download',
      },
      {
        name: 'spl_cajas_salud',
        endpoint: '/api/cajas-salud',
        columns: ['caja_id', 'nombre', 'sigla', 'tipo', 'estado'],
        filters: ['estado', 'tipo'],
        download: null,
      },
      {
        name: 'spl_supermercados_autorizados',
        endpoint: '/api/supermercados',
        columns: ['supermercado_id', 'cadena', 'sucursal', 'municipio', 'direccion', 'estado'],
        filters: ['cadena', 'municipio', 'estado'],
        download: null,
      },
    ],
  }

  return NextResponse.json(schema, { headers: CORS })
}
