'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { Empleador } from '@/types/database'

const columns: ColumnDef<Empleador, unknown>[] = [
  { accessorKey: 'empleador_id', header: 'ID' },
  { accessorKey: 'nit',          header: 'NIT' },
  { accessorKey: 'razon_social', header: 'Razón Social' },
  {
    accessorKey: 'tipo',
    header: 'Tipo',
    cell: ({ getValue }) => (
      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
        {getValue<string>()}
      </Badge>
    ),
  },
  { accessorKey: 'nro_patronal', header: 'Nro Patronal' },
  { accessorKey: 'municipio',    header: 'Municipio' },
]

export function EmpleadoresTable({ data }: { data: Empleador[] }) {
  return <DataTable columns={columns} data={data} />
}
