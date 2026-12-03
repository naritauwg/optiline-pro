import { Navbar } from '@/components/optiline/navbar'
import { Hero } from '@/components/optiline/hero'
import { ProductionDashboard } from '@/components/optiline/production-dashboard'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductionDashboard />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 OptiLine Pro. Control de producción industrial.</p>
          <p className="font-mono text-xs">v2.4.0 · Planta Monterrey</p>
        </div>
      </footer>
    </>
  )
}
