import Image from 'next/image'
import { ArrowRight, Plus } from 'lucide-react'

const HIGHLIGHTS = [
  { value: '94.2%', label: 'OEE promedio' },
  { value: '-18%', label: 'Tiempo de inactividad' },
  { value: '24/7', label: 'Monitoreo en vivo' },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-primary">
            Industria 4.0 · Control de producción
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Eficiencia industrial en cada <span className="text-primary">lote</span> que produces
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            OptiLine Pro centraliza el seguimiento de lotes, líneas y turnos en tiempo real. Detecta cuellos de
            botella, reduce paros y toma decisiones con datos precisos desde la planta.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#registro"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Plus className="size-4" aria-hidden="true" />
              Registrar Nuevo Lote
            </a>
            <a
              href="#lotes"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
            >
              Ver producción activa
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-xs text-muted-foreground sm:text-sm">{item.label}</dt>
                <dd className="font-mono text-2xl font-semibold">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/production-line.png"
              alt="Línea de producción automatizada con brazos robóticos"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 rounded-xl border border-border bg-card/95 p-4 backdrop-blur sm:left-8 sm:right-auto sm:w-72">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Línea A1 · Ensamblaje</span>
              <span className="flex items-center gap-1.5 text-success">
                <span className="size-1.5 rounded-full bg-success" />
                Activa
              </span>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold">
              984 <span className="text-sm font-normal text-muted-foreground">/ 1,200 uds</span>
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[82%] rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
