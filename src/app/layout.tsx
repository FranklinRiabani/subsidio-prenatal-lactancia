import type { Metadata } from 'next'
import { IBM_Plex_Sans } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/sidebar'

const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'SPL — Subsidio Prenatal y de Lactancia',
  description: 'Sistema de información del Subsidio Prenatal y de Lactancia — Bolivia',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={ibmPlexSans.variable}>
      <body className="flex min-h-screen bg-orange-50/30 font-sans antialiased">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
