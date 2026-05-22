'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { Afiliacion } from '@/types/database'

const columns: ColumnDef<Afiliacion, unknown>[] = [
  { accessorKey: 'afiliacion_id',    header: 'ID' },
  { accessorKey: 'ci_beneficiaria',  header: 'CI Beneficiaria' },
  { accessorKey: 'empleador_id',     header: 'Empleador ID' },
  { accessorKey: 'caja_id',          header: 'Caja ID' },
  { accessorKey: 'fecha_afiliacion', header: 'Fecha Afiliación' },
  { accessorKey: 'nro_matricula',    header: 'Nro Matrícula' },
  { accessorKey: 'tipo_subsidio',    header: 'Tipo Subsidio' },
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

export function AfiliacionesTable({ data }: { data: Afiliacion[] }) {
  return <DataTable columns={columns} data={data} />
}
