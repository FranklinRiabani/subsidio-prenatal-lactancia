'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { CertificadoMedico } from '@/types/database'

const columns: ColumnDef<CertificadoMedico, unknown>[] = [
  { accessorKey: 'certificado_id',       header: 'ID' },
  { accessorKey: 'afiliacion_id',        header: 'Afiliación ID' },
  { accessorKey: 'fecha_emision',        header: 'Fecha Emisión' },
  { accessorKey: 'semana_gestacion',     header: 'Semana Gestación' },
  { accessorKey: 'fecha_probable_parto', header: 'Fecha Probable Parto' },
  { accessorKey: 'medico_responsable',   header: 'Médico Responsable' },
  {
    accessorKey: 'estado',
    header: 'Estado',
    cell: ({ getValue }) => {
      const v = getValue<string>()
      return (
        <Badge className={v === 'Válido' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-red-100 text-red-700 hover:bg-red-100'}>
          {v}
        </Badge>
      )
    },
  },
]

export function CertificadosTable({ data }: { data: CertificadoMedico[] }) {
  return <DataTable columns={columns} data={data} />
}
