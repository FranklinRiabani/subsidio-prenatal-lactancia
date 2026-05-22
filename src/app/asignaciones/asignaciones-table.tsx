'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { AsignacionMensual } from '@/types/database'

const columns: ColumnDef<AsignacionMensual, unknown>[] = [
  { accessorKey: 'asignacion_id', header: 'ID' },
  { accessorKey: 'afiliacion_id', header: 'Afiliación ID' },
  { accessorKey: 'mes',           header: 'Mes' },
  { accessorKey: 'gestion',       header: 'Gestión' },
  {
    accessorKey: 'monto_bs',
    header: 'Monto Total (Bs)',
    cell: ({ getValue }) => (
      <span className="font-mono text-gray-800">
        {Number(getValue<number>()).toFixed(2)}
      </span>
    ),
  },
  {
    id: 'split',
    header: 'Productos / Carnes',
    cell: ({ row }) => {
      const prod   = row.original.monto_productos ?? 0
      const carnes = row.original.monto_carnes ?? 0
      const total  = prod + carnes || 1
      return (
        <div className="flex gap-1 items-center min-w-32">
          <div className="flex h-2 rounded-full overflow-hidden w-24">
            <div className="bg-orange-400" style={{ width: `${(prod / total) * 100}%` }} />
            <div className="bg-amber-200"  style={{ width: `${(carnes / total) * 100}%` }} />
          </div>
          <span className="text-xs text-gray-500">
            {prod.toFixed(0)}/{carnes.toFixed(0)}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge className={v === 'Acreditado' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-100'}>
          {v}
        </Badge>
      )
    },
  },
]

export function AsignacionesTable({ data }: { data: AsignacionMensual[] }) {
  return <DataTable columns={columns} data={data} />
}
