'use client'

import { useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

interface DataTableProps<TData> {
  columns: ColumnDef<TData, unknown>[]
  data: TData[]
  pageSize?: number
}

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

function getPageNumbers(currentPage: number, pageCount: number): (number | '…')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1)
  if (currentPage <= 4) return [1, 2, 3, 4, 5, '…', pageCount]
  if (currentPage >= pageCount - 3) return [1, '…', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount]
  return [1, '…', currentPage - 1, currentPage, currentPage + 1, '…', pageCount]
}

export function DataTable<TData>({ columns, data, pageSize = 25 }: DataTableProps<TData>) {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: pageSize })

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { pagination },
    onPaginationChange: setPagination,
  })

  const size = pagination.pageSize

  const currentPage = table.getState().pagination.pageIndex + 1
  const pageCount = table.getPageCount()
  const pageNumbers = getPageNumbers(currentPage, pageCount)

  const firstRow = table.getState().pagination.pageIndex * size + 1
  const lastRow = Math.min(firstRow + size - 1, data.length)

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-orange-100 overflow-hidden">
        <Table>
          <TableHeader className="bg-orange-50">
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id} className="border-orange-100 hover:bg-orange-50">
                {hg.headers.map(h => (
                  <TableHead key={h.id} className="text-orange-800 font-semibold text-xs uppercase tracking-wide">
                    {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} className="border-orange-50 hover:bg-orange-50/50">
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="text-sm py-2.5">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center py-12 text-gray-400">
                  Sin datos
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        {/* Info + page size selector */}
        <div className="flex items-center gap-3">
          <span>
            {data.length > 0
              ? `${firstRow.toLocaleString()}–${lastRow.toLocaleString()} de ${data.length.toLocaleString()} registros`
              : '0 registros'}
          </span>
          <Select
            value={String(size)}
            onValueChange={val => {
              setPagination({ pageIndex: 0, pageSize: Number(val) })
            }}
          >
            <SelectTrigger className="h-8 w-[90px] border-orange-200 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZE_OPTIONS.map(n => (
                <SelectItem key={n} value={String(n)} className="text-xs">
                  {n} / pág.
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-1">
          <Button
            variant="outline" size="sm"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            className="border-orange-200 hover:bg-orange-50 px-2"
            aria-label="Primera página"
          >
            <ChevronsLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline" size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="border-orange-200 hover:bg-orange-50 px-2"
            aria-label="Página anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {pageNumbers.map((p, i) =>
            p === '…' ? (
              <span key={`ellipsis-${i}`} className="px-2 text-gray-400 select-none">…</span>
            ) : (
              <Button
                key={p}
                variant={p === currentPage ? 'default' : 'outline'}
                size="sm"
                onClick={() => table.setPageIndex((p as number) - 1)}
                className={
                  p === currentPage
                    ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-500 min-w-[32px] px-2'
                    : 'border-orange-200 hover:bg-orange-50 min-w-[32px] px-2'
                }
              >
                {p}
              </Button>
            )
          )}

          <Button
            variant="outline" size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="border-orange-200 hover:bg-orange-50 px-2"
            aria-label="Página siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button
            variant="outline" size="sm"
            onClick={() => table.setPageIndex(pageCount - 1)}
            disabled={!table.getCanNextPage()}
            className="border-orange-200 hover:bg-orange-50 px-2"
            aria-label="Última página"
          >
            <ChevronsRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
