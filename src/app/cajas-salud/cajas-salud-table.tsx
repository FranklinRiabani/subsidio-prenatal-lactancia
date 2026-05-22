'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { CajaSalud } from '@/types/database'

const columns: ColumnDef<CajaSalud, unknown>[] = [
  { accessorKey: 'caja_id', header: 'ID' },
  { accessorKey: 'nombre',  header: 'Nombre' },
  { accessorKey: 'sigla',   header: 'Sigla' },
  { accessorKey: 'tipo',    header: 'Tipo' },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge className={v === 'Activa' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-100'}>
          {v}
        </Badge>
      )
    },
  },
]

export function CajasSaludTable({ data }: { data: CajaSalud[] }) {
  return <DataTable columns={columns} data={data} />
}
