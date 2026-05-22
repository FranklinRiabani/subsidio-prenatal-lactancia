import Link from 'next/link'
import { Download } from 'lucide-react'

interface PageHeaderProps {
  title: string
  description: string
  count: number
  downloadHref?: string
}

export function PageHeader({ title, description, count, downloadHref }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
        <p className="text-xs text-orange-600 font-medium mt-1">{count.toLocaleString()} registros</p>
      </div>
      {downloadHref && (
        <Link
          href={downloadHref}
          className="inline-flex items-center gap-2 rounded-lg border border-orange-200 px-3 py-1.5 text-sm text-orange-700 hover:bg-orange-50 transition-colors"
        >
          <Download className="w-4 h-4" />
          Descargar CSV
        </Link>
      )}
    </div>
  )
}
