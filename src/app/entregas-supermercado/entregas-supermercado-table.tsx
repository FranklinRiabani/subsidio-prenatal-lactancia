'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { EntregaSupermercado } from '@/types/database'

const columns: ColumnDef<EntregaSupermercado, unknown>[] = [
  { accessorKey: 'entrega_super_id', header: 'ID' },
  { accessorKey: 'asignacion_id',    header: 'Asignación ID' },
  { accessorKey: 'ci_beneficiaria',  header: 'CI Beneficiaria' },
  { accessorKey: 'supermercado_id',  header: 'Supermercado ID' },
  { accessorKey: 'fecha_retiro',     header: 'Fecha Retiro' },
  {
    accessorKey: 'tipo_carne',
    header: 'Tipo de Carne',
    cell: ({ getValue }) => (
      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
        {getValue<string>()}
      </Badge>
    ),
  },
  {
    accessorKey: 'cantidad_kg',
    header: 'Cantidad (kg)',
    cell: ({ getValue }) => {
      const v = getValue<number | null>()
      return v != null ? <span className="font-mono">{v.toFixed(2)} kg</span> : '—'
    },
  },
  {
    accessorKey: 'monto_bs',
    header: 'Monto (Bs)',
    cell: ({ getValue }) => {
      const v = getValue<number | null>()
      return v != null ? <span className="font-mono">Bs {v.toFixed(2)}</span> : '—'
    },
  },
]

export function EntregasSupermercadoTable({ data }: { data: EntregaSupermercado[] }) {
  return <DataTable columns={columns} data={data} />
}
