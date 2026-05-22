'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { SupermercadoAutorizado } from '@/types/database'

const CADENA_COLORS: Record<string, string> = {
  Hipermaxi:  'bg-red-100 text-red-700 hover:bg-red-100',
  'IC Norte':  'bg-blue-100 text-blue-700 hover:bg-blue-100',
  Fidalga:    'bg-purple-100 text-purple-700 hover:bg-purple-100',
}

const columns: ColumnDef<SupermercadoAutorizado, unknown>[] = [
  { accessorKey: 'supermercado_id', header: 'ID' },
  {
    accessorKey: 'cadena',
    header: 'Cadena',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return <Badge className={CADENA_COLORS[v] ?? 'bg-gray-100 text-gray-700 hover:bg-gray-100'}>{v}</Badge>
    },
  },
  { accessorKey: 'sucursal',  header: 'Sucursal' },
  { accessorKey: 'municipio', header: 'Municipio' },
  { accessorKey: 'direccion', header: 'Dirección' },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge className={v === 'Activo' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-100'}>
          {v}
        </Badge>
      )
    },
  },
]

export function SupermercadosTable({ data }: { data: SupermercadoAutorizado[] }) {
  return <DataTable columns={columns} data={data} />
}
