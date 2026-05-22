'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { EntregaAgencia } from '@/types/database'

const columns: ColumnDef<EntregaAgencia, unknown>[] = [
  { accessorKey: 'entrega_ag_id',  header: 'ID' },
  { accessorKey: 'asignacion_id',  header: 'Asignación ID' },
  { accessorKey: 'ci_beneficiaria',header: 'CI Beneficiaria' },
  { accessorKey: 'fecha_entrega',  header: 'Fecha Entrega' },
  { accessorKey: 'productos',      header: 'Productos' },
  { accessorKey: 'lote',           header: 'Lote' },
  {
    accessorKey: 'peso_kg',
    header: 'Peso (kg)',
    cell: ({ getValue }) => {
      const v = getValue<number | null>()
      return v != null ? <span className="font-mono">{v.toFixed(2)} kg</span> : '—'
    },
  },
  { accessorKey: 'punto_entrega', header: 'Punto de Entrega' },
]

export function EntregasAgenciaTable({ data }: { data: EntregaAgencia[] }) {
  return <DataTable columns={columns} data={data} />
}
