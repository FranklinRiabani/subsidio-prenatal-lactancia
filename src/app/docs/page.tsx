import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const tables = [
  {
    name: 'spl_afiliaciones',
    endpoint: '/api/afiliaciones',
    description: 'Registro principal de beneficiarias afiliadas al programa SPL.',
    columns: [
      { name: 'afiliacion_id', type: 'SERIAL', pk: true },
      { name: 'ci_beneficiaria', type: 'TEXT', note: 'Cédula de identidad' },
      { name: 'empleador_id', type: 'INTEGER', fk: 'spl_empleadores' },
      { name: 'caja_id', type: 'INTEGER', fk: 'spl_cajas_salud' },
      { name: 'fecha_afiliacion', type: 'TEXT' },
      { name: 'nro_matricula', type: 'TEXT', nullable: true },
      { name: 'tipo_subsidio', type: 'TEXT', note: 'Prenatal / Lactancia' },
      { name: 'estado', type: 'TEXT', note: 'Activa / Inactiva' },
    ],
  },
  {
    name: 'spl_certificados_medicos',
    endpoint: '/api/certificados',
    description: 'Certificados médicos emitidos para gestación o lactancia.',
    columns: [
      { name: 'certificado_id', type: 'SERIAL', pk: true },
      { name: 'afiliacion_id', type: 'INTEGER', fk: 'spl_afiliaciones' },
      { name: 'fecha_emision', type: 'TEXT' },
      { name: 'semana_gestacion', type: 'INTEGER', nullable: true },
      { name: 'fecha_probable_parto', type: 'TEXT', nullable: true },
      { name: 'medico_responsable', type: 'TEXT', nullable: true },
      { name: 'estado', type: 'TEXT', note: 'Válido / Vencido' },
    ],
  },
  {
    name: 'spl_asignaciones_mensuales',
    endpoint: '/api/asignaciones',
    description: 'Asignaciones económicas mensuales por beneficiaria.',
    columns: [
      { name: 'asignacion_id', type: 'SERIAL', pk: true },
      { name: 'afiliacion_id', type: 'INTEGER', fk: 'spl_afiliaciones' },
      { name: 'mes', type: 'INTEGER', note: '1–12' },
      { name: 'gestion', type: 'INTEGER', note: 'Año' },
      { name: 'monto_bs', type: 'NUMERIC(10,2)' },
      { name: 'monto_productos', type: 'NUMERIC(10,2)', nullable: true, note: 'Canal Agencia' },
      { name: 'monto_carnes', type: 'NUMERIC(10,2)', nullable: true, note: 'Canal Supermercado' },
      { name: 'estado', type: 'TEXT', note: 'Acreditado / Pendiente' },
    ],
  },
  {
    name: 'spl_entregas_agencia',
    endpoint: '/api/entregas-agencia',
    description: 'Entregas de productos nutricionales vía Agencia Distribuidora SEDEM.',
    columns: [
      { name: 'entrega_ag_id', type: 'SERIAL', pk: true },
      { name: 'asignacion_id', type: 'INTEGER', fk: 'spl_asignaciones_mensuales' },
      { name: 'ci_beneficiaria', type: 'TEXT' },
      { name: 'fecha_entrega', type: 'TEXT' },
      { name: 'productos', type: 'TEXT', nullable: true },
      { name: 'lote', type: 'TEXT', nullable: true },
      { name: 'peso_kg', type: 'NUMERIC(6,2)', nullable: true },
      { name: 'punto_entrega', type: 'TEXT', nullable: true },
    ],
  },
  {
    name: 'spl_entregas_supermercado',
    endpoint: '/api/entregas-supermercado',
    description: 'Retiros de productos cárnicos en supermercados autorizados.',
    columns: [
      { name: 'entrega_super_id', type: 'SERIAL', pk: true },
      { name: 'asignacion_id', type: 'INTEGER', fk: 'spl_asignaciones_mensuales' },
      { name: 'ci_beneficiaria', type: 'TEXT' },
      { name: 'supermercado_id', type: 'INTEGER', fk: 'spl_supermercados_autorizados' },
      { name: 'fecha_retiro', type: 'TEXT' },
      { name: 'tipo_carne', type: 'TEXT', note: 'Vaca / Cerdo / Pollo / Pescado' },
      { name: 'cantidad_kg', type: 'NUMERIC(6,2)', nullable: true },
      { name: 'monto_bs', type: 'NUMERIC(10,2)', nullable: true },
    ],
  },
  {
    name: 'spl_empleadores',
    endpoint: '/api/empleadores',
    description: 'Catálogo de empleadores formales registrados.',
    columns: [
      { name: 'empleador_id', type: 'SERIAL', pk: true },
      { name: 'nit', type: 'TEXT' },
      { name: 'razon_social', type: 'TEXT' },
      { name: 'tipo', type: 'TEXT' },
      { name: 'nro_patronal', type: 'TEXT', nullable: true },
      { name: 'municipio', type: 'TEXT', nullable: true },
    ],
  },
  {
    name: 'spl_cajas_salud',
    endpoint: '/api/cajas-salud',
    description: 'Cajas de salud habilitadas para el programa SPL.',
    columns: [
      { name: 'caja_id', type: 'SERIAL', pk: true },
      { name: 'nombre', type: 'TEXT' },
      { name: 'sigla', type: 'TEXT' },
      { name: 'tipo', type: 'TEXT', nullable: true },
      { name: 'estado', type: 'TEXT', note: 'Activa / Inactiva' },
    ],
  },
  {
    name: 'spl_supermercados_autorizados',
    endpoint: '/api/supermercados',
    description: 'Sucursales autorizadas de Hipermaxi, IC Norte y Fidalga.',
    columns: [
      { name: 'supermercado_id', type: 'SERIAL', pk: true },
      { name: 'cadena', type: 'TEXT', note: 'Hipermaxi / IC Norte / Fidalga' },
      { name: 'sucursal', type: 'TEXT' },
      { name: 'municipio', type: 'TEXT' },
      { name: 'direccion', type: 'TEXT', nullable: true },
      { name: 'estado', type: 'TEXT', note: 'Activo / Inactivo' },
    ],
  },
]

export default function DocsPage() {
  return (
    <div className="p-8 space-y-10 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Documentación SPL</h1>
        <p className="text-sm text-gray-500 mt-1">
          Sistema de Subsidio Prenatal y de Lactancia — API Reference y Esquema de Base de Datos
        </p>
      </div>

      {/* Flujo */}
      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">Flujo del Programa</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            El programa SPL entrega un subsidio mensual a trabajadoras formales afiliadas a cajas de salud en Bolivia,
            a través de dos canales: productos nutricionales vía Agencia Distribuidora SEDEM, y productos cárnicos
            vía supermercados autorizados (Hipermaxi, IC Norte, Fidalga).
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {[
              { label: 'Afiliación', color: 'bg-orange-100 text-orange-700' },
              { label: '→', color: '' },
              { label: 'Certificado Médico', color: 'bg-amber-100 text-amber-700' },
              { label: '→', color: '' },
              { label: 'Asignación Mensual', color: 'bg-yellow-100 text-yellow-700' },
              { label: '→', color: '' },
              { label: 'Entrega Agencia', color: 'bg-green-100 text-green-700' },
              { label: '+', color: '' },
              { label: 'Entrega Supermercado', color: 'bg-blue-100 text-blue-700' },
            ].map((step, i) =>
              step.color ? (
                <Badge key={i} className={`${step.color} hover:${step.color} font-medium`}>
                  {step.label}
                </Badge>
              ) : (
                <span key={i} className="text-gray-400 font-bold">{step.label}</span>
              )
            )}
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg bg-orange-50 p-4 border border-orange-100">
              <p className="text-xs font-semibold text-orange-700 uppercase tracking-wide mb-1">Canal Agencia</p>
              <p className="text-sm text-gray-600">
                Distribución de productos nutricionales (aceite, arroz, harina, leche, etc.) a través de la
                Agencia Distribuidora del SEDEM en puntos de entrega fijos.
              </p>
            </div>
            <div className="rounded-lg bg-amber-50 p-4 border border-amber-100">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">Canal Supermercado</p>
              <p className="text-sm text-gray-600">
                Retiro de productos cárnicos (vaca, cerdo, pollo, pescado) en sucursales autorizadas
                de Hipermaxi, IC Norte y Fidalga.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tablas */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-gray-800">Tablas de la Base de Datos</h2>
        {tables.map(table => (
          <Card key={table.name} className="border-orange-100">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-sm font-mono text-orange-700">{table.name}</CardTitle>
                <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-100 font-mono text-xs">
                  GET {table.endpoint}
                </Badge>
              </div>
              <p className="text-sm text-gray-500">{table.description}</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-orange-100">
                      <th className="text-left py-2 pr-4 text-xs font-semibold text-gray-500 uppercase">Columna</th>
                      <th className="text-left py-2 pr-4 text-xs font-semibold text-gray-500 uppercase">Tipo</th>
                      <th className="text-left py-2 pr-4 text-xs font-semibold text-gray-500 uppercase">Notas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table.columns.map(col => (
                      <tr key={col.name} className="border-b border-orange-50 last:border-0">
                        <td className="py-2 pr-4 font-mono text-gray-800">
                          {col.name}
                          {col.pk && <span className="ml-1 text-orange-500 text-xs">PK</span>}
                        </td>
                        <td className="py-2 pr-4 font-mono text-gray-500 text-xs">{col.type}</td>
                        <td className="py-2 text-gray-400 text-xs">
                          {col.nullable && <span className="mr-1 text-gray-300">nullable</span>}
                          {col.fk && <span className="text-blue-400">→ {col.fk}</span>}
                          {col.note && <span>{col.note}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* API Reference */}
      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">API Reference</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-gray-600">
          <p>Todos los endpoints devuelven JSON con <code className="bg-orange-50 px-1 rounded">system: &quot;SPL&quot;</code> y CORS abierto.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-orange-100">
                  <th className="text-left py-2 pr-6 text-xs font-semibold text-gray-500 uppercase">Endpoint</th>
                  <th className="text-left py-2 pr-6 text-xs font-semibold text-gray-500 uppercase">Descripción</th>
                  <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Filtros</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-50">
                {[
                  { ep: 'GET /api/afiliaciones', desc: 'Listar afiliaciones', filters: 'ci, caja_id, empleador_id, tipo_subsidio, estado' },
                  { ep: 'GET /api/afiliaciones/:id', desc: 'Afiliación por ID', filters: '—' },
                  { ep: 'GET /api/afiliaciones/download', desc: 'Exportar CSV', filters: '—' },
                  { ep: 'GET /api/certificados', desc: 'Listar certificados', filters: 'estado, afiliacion_id' },
                  { ep: 'GET /api/asignaciones', desc: 'Listar asignaciones', filters: 'estado, gestion, mes, afiliacion_id' },
                  { ep: 'GET /api/entregas-agencia', desc: 'Listar entregas agencia', filters: 'ci, asignacion_id' },
                  { ep: 'GET /api/entregas-supermercado', desc: 'Listar entregas supermercado', filters: 'ci, tipo_carne, supermercado_id' },
                  { ep: 'GET /api/empleadores', desc: 'Listar empleadores', filters: 'tipo, municipio' },
                  { ep: 'GET /api/cajas-salud', desc: 'Listar cajas de salud', filters: 'estado, tipo' },
                  { ep: 'GET /api/supermercados', desc: 'Listar supermercados', filters: 'cadena, municipio, estado' },
                  { ep: 'GET /api/schema', desc: 'Esquema completo de la API', filters: '—' },
                ].map(row => (
                  <tr key={row.ep}>
                    <td className="py-2 pr-6 font-mono text-xs text-orange-700">{row.ep}</td>
                    <td className="py-2 pr-6 text-gray-600">{row.desc}</td>
                    <td className="py-2 text-gray-400 text-xs">{row.filters}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
