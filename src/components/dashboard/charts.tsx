'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts'

const ORANGE_PALETTE = ['#E67E22', '#F39C12', '#F5CBA7', '#D35400', '#FAD7A0', '#FDF2E9', '#CA6F1E', '#EB984E']

interface EntregasPorMesData {
  mes: string
  agencia: number
  supermercado: number
}

interface PieData {
  name: string
  value: number
}

interface BarData {
  name: string
  value: number
}

export function EntregasPorMesChart({ data }: { data: EntregasPorMesData[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#FDF2E9" />
        <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Legend />
        <Bar dataKey="agencia" name="Agencia SEDEM" fill="#E67E22" radius={[4, 4, 0, 0]} />
        <Bar dataKey="supermercado" name="Supermercado" fill="#F5CBA7" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function PieChartGeneric({ data, title }: { data: PieData[]; title: string }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={110}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
          labelLine={false}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={ORANGE_PALETTE[i % ORANGE_PALETTE.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function TopEmpleadoresChart({ data }: { data: BarData[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 120, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#FDF2E9" />
        <XAxis type="number" tick={{ fontSize: 12 }} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={120} />
        <Tooltip />
        <Bar dataKey="value" name="Beneficiarias" fill="#E67E22" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
