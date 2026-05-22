export const dynamic = 'force-dynamic'

import { getPool } from '@/lib/db'
import { StatCard } from '@/components/dashboard/stat-card'
import { EntregasPorMesChart, PieChartGeneric, TopEmpleadoresChart } from '@/components/dashboard/charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FileText, DollarSign, Package, ShoppingCart, Banknote } from 'lucide-react'

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

async function getDashboardData() {
  const pool = await getPool()

  const [
    { recordset: [{ cnt: afiliacionesActivas }] },
    { recordset: [{ cnt: certificadosValidos }] },
    { recordset: [{ cnt: asignacionesAcreditadas }] },
    { recordset: [{ cnt: entregasAgencia }] },
    { recordset: [{ cnt: entregasSupermercado }] },
    { recordset: [{ total: montoTotal }] },
    { recordset: agMesData },
    { recordset: supMesData },
    { recordset: cajaData },
    { recordset: carneData },
    { recordset: topEmpleadoresData },
  ] = await Promise.all([
    pool.request().query(`SELECT COUNT(*) AS cnt FROM spl_afiliaciones WHERE CAST(estado AS NVARCHAR(MAX)) = 'Activa'`),
    pool.request().query(`SELECT COUNT(*) AS cnt FROM spl_certificados_medicos WHERE CAST(estado AS NVARCHAR(MAX)) = 'Válido'`),
    pool.request().query(`SELECT COUNT(*) AS cnt FROM spl_asignaciones_mensuales WHERE CAST(estado AS NVARCHAR(MAX)) = 'Acreditado'`),
    pool.request().query(`SELECT COUNT(*) AS cnt FROM spl_entregas_agencia`),
    pool.request().query(`SELECT COUNT(*) AS cnt FROM spl_entregas_supermercado`),
    pool.request().query(`SELECT ISNULL(SUM(monto_bs), 0) AS total FROM spl_asignaciones_mensuales WHERE CAST(estado AS NVARCHAR(MAX)) = 'Acreditado'`),
    pool.request().query(`
      SELECT a.mes, COUNT(*) AS cnt
      FROM spl_entregas_agencia e
      JOIN spl_asignaciones_mensuales a ON e.asignacion_id = a.asignacion_id
      GROUP BY a.mes ORDER BY a.mes
    `),
    pool.request().query(`
      SELECT a.mes, COUNT(*) AS cnt
      FROM spl_entregas_supermercado s
      JOIN spl_asignaciones_mensuales a ON s.asignacion_id = a.asignacion_id
      GROUP BY a.mes ORDER BY a.mes
    `),
    pool.request().query(`
      SELECT c.sigla AS name, COUNT(*) AS value
      FROM spl_afiliaciones af
      JOIN spl_cajas_salud c ON af.caja_id = c.caja_id
      GROUP BY c.sigla ORDER BY value DESC
    `),
    pool.request().query(`
      SELECT tipo_carne AS name, COUNT(*) AS value
      FROM spl_entregas_supermercado
      GROUP BY tipo_carne ORDER BY value DESC
    `),
    pool.request().query(`
      SELECT TOP 10 e.razon_social AS name, COUNT(*) AS value
      FROM spl_afiliaciones af
      JOIN spl_empleadores e ON af.empleador_id = e.empleador_id
      GROUP BY e.empleador_id, e.razon_social
      ORDER BY value DESC
    `),
  ])

  // Construir datos de entregas por mes
  const agenciaPorMes: Record<number, number> = {}
  const superPorMes: Record<number, number> = {}
  agMesData.forEach((r: { mes: number; cnt: number }) => { agenciaPorMes[r.mes] = r.cnt })
  supMesData.forEach((r: { mes: number; cnt: number }) => { superPorMes[r.mes] = r.cnt })
  const mesesSet = new Set([...Object.keys(agenciaPorMes), ...Object.keys(superPorMes)].map(Number))
  const entregasMesData = Array.from(mesesSet).sort((a, b) => a - b).map(mes => ({
    mes: MESES[mes - 1] ?? `M${mes}`,
    agencia: agenciaPorMes[mes] ?? 0,
    supermercado: superPorMes[mes] ?? 0,
  }))

  return {
    afiliacionesActivas: afiliacionesActivas ?? 0,
    certificadosValidos: certificadosValidos ?? 0,
    asignacionesAcreditadas: asignacionesAcreditadas ?? 0,
    entregasAgencia: entregasAgencia ?? 0,
    entregasSupermercado: entregasSupermercado ?? 0,
    montoTotal: Number(montoTotal ?? 0),
    entregasMesData,
    cajaData: cajaData as { name: string; value: number }[],
    carneData: carneData as { name: string; value: number }[],
    topEmpleadores: (topEmpleadoresData as { name: string; value: number }[]).map(r => ({
      name: r.name.slice(0, 28),
      value: r.value,
    })),
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData()

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen del programa SPL — Bolivia</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard title="Afiliaciones Activas" value={data.afiliacionesActivas.toLocaleString()} icon={Users} />
        <StatCard title="Certificados Válidos" value={data.certificadosValidos.toLocaleString()} icon={FileText} />
        <StatCard title="Asignaciones Acreditadas" value={data.asignacionesAcreditadas.toLocaleString()} icon={DollarSign} />
        <StatCard title="Entregas Agencia" value={data.entregasAgencia.toLocaleString()} icon={Package} description="Productos SEDEM" />
        <StatCard title="Entregas Supermercado" value={data.entregasSupermercado.toLocaleString()} icon={ShoppingCart} description="Productos cárnicos" />
        <StatCard
          title="Monto Total Distribuido"
          value={`Bs ${data.montoTotal.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={Banknote}
        />
      </div>

      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-700">Entregas por Canal y Mes</CardTitle>
        </CardHeader>
        <CardContent>
          <EntregasPorMesChart data={data.entregasMesData} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-orange-100">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-700">Afiliaciones por Caja de Salud</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChartGeneric data={data.cajaData} title="Cajas de Salud" />
          </CardContent>
        </Card>

        <Card className="border-orange-100">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-gray-700">Entregas por Tipo de Carne</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChartGeneric data={data.carneData} title="Tipo de Carne" />
          </CardContent>
        </Card>
      </div>

      <Card className="border-orange-100">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-700">Top 10 Empleadores por Beneficiarias</CardTitle>
        </CardHeader>
        <CardContent>
          <TopEmpleadoresChart data={data.topEmpleadores} />
        </CardContent>
      </Card>
    </div>
  )
}
