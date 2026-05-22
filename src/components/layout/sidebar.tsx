'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  FileText,
  DollarSign,
  Package,
  ShoppingCart,
  Building2,
  Heart,
  Store,
  BookOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const transaccionales = [
  { href: '/afiliaciones', label: 'Afiliaciones', icon: Users },
  { href: '/certificados', label: 'Certificados Médicos', icon: FileText },
  { href: '/asignaciones', label: 'Asignaciones', icon: DollarSign },
  { href: '/entregas-agencia', label: 'Entregas Agencia', icon: Package },
  { href: '/entregas-supermercado', label: 'Entregas Supermercado', icon: ShoppingCart },
]

const catalogos = [
  { href: '/empleadores', label: 'Empleadores', icon: Building2 },
  { href: '/cajas-salud', label: 'Cajas de Salud', icon: Heart },
  { href: '/supermercados', label: 'Supermercados', icon: Store },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-orange-100 flex flex-col">
      <div className="p-6 border-b border-orange-100">
        <Link href="/" className="flex flex-col gap-1">
          <span className="text-lg font-bold text-orange-600">SPL</span>
          <span className="text-xs text-gray-500 leading-tight">Subsidio Prenatal y de Lactancia</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <Link
            href="/"
            className={cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              pathname === '/'
                ? 'bg-orange-50 text-orange-700'
                : 'text-gray-600 hover:bg-orange-50 hover:text-orange-700'
            )}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Transaccionales
          </p>
          <ul className="space-y-1">
            {transaccionales.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                    pathname === href
                      ? 'bg-orange-50 text-orange-700 font-medium'
                      : 'text-gray-600 hover:bg-orange-50 hover:text-orange-700'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Catálogos
          </p>
          <ul className="space-y-1">
            {catalogos.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                    pathname === href
                      ? 'bg-orange-50 text-orange-700 font-medium'
                      : 'text-gray-600 hover:bg-orange-50 hover:text-orange-700'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
            Docs
          </p>
          <ul className="space-y-1">
            <li>
              <Link
                href="/docs"
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  pathname === '/docs'
                    ? 'bg-orange-50 text-orange-700 font-medium'
                    : 'text-gray-600 hover:bg-orange-50 hover:text-orange-700'
                )}
              >
                <BookOpen className="w-4 h-4" />
                Documentación
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-orange-100">
        <p className="text-xs text-gray-400 text-center">UCB · Proyecto DW 2026</p>
      </div>
    </aside>
  )
}
