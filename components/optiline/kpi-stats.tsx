import { Activity, AlertTriangle, Boxes, Gauge } from 'lucide-react'
import type { Batch } from '@/lib/batches'

export function KpiStats({ batches }: { batches: Batch[] }) {
  const active = batches.filter((b) => b.status === 'en_proceso').length
  const stopped = batches.filter((b) => b.status === 'detenido' || b.status === 'pausado').length
  const produced = batches.reduce((sum, b) => sum + b.produced, 0)
  const target = batches.reduce((sum, b) => sum + b.target, 0)
  const efficiency = target > 0 ? Math.round((produced / target) * 1000) / 10 : 0

  const stats = [
    { label: 'Lotes activos', value: active.toString(), hint: `${batches.length} lotes registrados`, icon: Activity, tone: 'text-success bg-success/12' },
    { label: 'Unidades producidas', value: produced.toLocaleString('es-MX'), hint: `Meta: ${target.toLocaleString('es-MX')} uds`, icon: Boxes, tone: 'text-info bg-info/12' },
    { label: 'Cumplimiento global', value: `${efficiency}%`, hint: 'Producido vs. objetivo', icon: Gauge, tone: 'text-primary bg-primary/12' },
    { label: 'Paros / pausas', value: stopped.toString(), hint: 'Requieren atención', icon: AlertTriangle, tone: 'text-destructive bg-destructive/12' },
  ]

  return (
    <section id="indicadores" aria-labelledby="kpi-title" className="scroll-mt-20">
      <h2 id="kpi-title" className="sr-only">
        Indicadores clave
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <span className={`flex size-8 items-center justify-center rounded-md ${stat.tone}`}>
                <stat.icon className="size-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-mono text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
