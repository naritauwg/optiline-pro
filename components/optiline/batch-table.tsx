'use client'

import { useMemo, useState } from 'react'
import { ArrowUpDown, ChevronRight, Pause, Play, Search, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { STATUS_FLOW, STATUS_META, type Batch, type BatchStatus } from '@/lib/batches'

type SortKey = 'code' | 'progress' | 'startDate'

const PRIORITY_CLASS = {
  alta: 'text-destructive',
  media: 'text-primary',
  baja: 'text-muted-foreground',
} as const

interface BatchTableProps {
  batches: Batch[]
  highlightId: string | null
  onStatusChange: (id: string, status: BatchStatus) => void
  onDelete: (id: string) => void
}

export function BatchTable({ batches, highlightId, onStatusChange, onDelete }: BatchTableProps) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<BatchStatus | 'todos'>('todos')
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'startDate', dir: 'desc' })

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = batches.filter((b) => {
      const matchesStatus = statusFilter === 'todos' || b.status === statusFilter
      const matchesQuery =
        !q ||
        b.code.toLowerCase().includes(q) ||
        b.product.toLowerCase().includes(q) ||
        b.operator.toLowerCase().includes(q) ||
        b.line.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
    const value = (b: Batch) =>
      sort.key === 'progress' ? b.produced / b.target : sort.key === 'code' ? b.code : b.startDate
    return [...filtered].sort((a, b) => {
      const va = value(a)
      const vb = value(b)
      const cmp = va < vb ? -1 : va > vb ? 1 : 0
      return sort.dir === 'asc' ? cmp : -cmp
    })
  }, [batches, query, statusFilter, sort])

  const toggleSort = (key: SortKey) =>
    setSort((prev) => ({ key, dir: prev.key === key && prev.dir === 'desc' ? 'asc' : 'desc' }))

  const nextStatus = (status: BatchStatus): BatchStatus | null => {
    const idx = STATUS_FLOW.indexOf(status)
    if (idx === -1) return 'en_proceso'
    return STATUS_FLOW[idx + 1] ?? null
  }

  const SortButton = ({ label, k }: { label: string; k: SortKey }) => (
    <button
      type="button"
      onClick={() => toggleSort(k)}
      className="inline-flex items-center gap-1 font-medium hover:text-foreground"
      aria-label={`Ordenar por ${label}`}
    >
      {label}
      <ArrowUpDown className={cn('size-3.5', sort.key === k ? 'text-primary' : 'opacity-50')} aria-hidden="true" />
    </button>
  )

  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-border bg-card">
      <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold">Lotes en producción</h3>
          <p className="text-sm text-muted-foreground">
            {rows.length} de {batches.length} lotes
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="batch-search" className="sr-only">
              Buscar lotes
            </label>
            <input
              id="batch-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar lote, producto, operador..."
              className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring sm:w-64"
            />
          </div>
          <label htmlFor="status-filter" className="sr-only">
            Filtrar por estado
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as BatchStatus | 'todos')}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
          >
            <option value="todos">Todos los estados</option>
            {Object.entries(STATUS_META).map(([value, meta]) => (
              <option key={value} value={value}>
                {meta.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="px-5 py-3">
                <SortButton label="Lote" k="code" />
              </th>
              <th scope="col" className="px-5 py-3 font-medium">Línea / Turno</th>
              <th scope="col" className="px-5 py-3">
                <SortButton label="Progreso" k="progress" />
              </th>
              <th scope="col" className="px-5 py-3 font-medium">Estado</th>
              <th scope="col" className="px-5 py-3">
                <SortButton label="Inicio" k="startDate" />
              </th>
              <th scope="col" className="px-5 py-3 text-right font-medium">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  No se encontraron lotes con los filtros actuales.
                </td>
              </tr>
            )}
            {rows.map((b) => {
              const pct = Math.min(100, Math.round((b.produced / b.target) * 100))
              const meta = STATUS_META[b.status]
              const next = nextStatus(b.status)
              const canPause = b.status === 'en_proceso'
              return (
                <tr
                  key={b.id}
                  className={cn(
                    'border-b border-border transition-colors last:border-0 hover:bg-accent/40',
                    highlightId === b.id && 'bg-primary/8',
                  )}
                >
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="whitespace-nowrap font-mono font-medium">{b.code}</span>
                      <span className="whitespace-nowrap text-muted-foreground">{b.product}</span>
                      <span className={cn('text-xs capitalize', PRIORITY_CLASS[b.priority])}>
                        Prioridad {b.priority}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="whitespace-nowrap">{b.line}</span>
                      <span className="whitespace-nowrap text-xs text-muted-foreground">
                        Turno {b.shift} · {b.operator}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex w-40 flex-col gap-1.5">
                      <div className="flex justify-between font-mono text-xs">
                        <span>
                          {b.produced.toLocaleString('es-MX')} / {b.target.toLocaleString('es-MX')}
                        </span>
                        <span className="text-muted-foreground">{pct}%</span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-muted"
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Progreso del lote ${b.code}`}
                      >
                        <div
                          className={cn('h-full rounded-full', b.status === 'detenido' ? 'bg-destructive' : 'bg-primary')}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset',
                        meta.className,
                      )}
                    >
                      <span className={cn('size-1.5 rounded-full', meta.dot)} />
                      {meta.label}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-muted-foreground">
                    {new Date(`${b.startDate}T00:00:00`).toLocaleDateString('es-MX', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      {canPause && (
                        <button
                          type="button"
                          onClick={() => onStatusChange(b.id, 'pausado')}
                          className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-warning"
                          aria-label={`Pausar lote ${b.code}`}
                          title="Pausar"
                        >
                          <Pause className="size-4" />
                        </button>
                      )}
                      {next && (
                        <button
                          type="button"
                          onClick={() => onStatusChange(b.id, next)}
                          className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent"
                          aria-label={`Cambiar lote ${b.code} a ${STATUS_META[next].label}`}
                        >
                          {next === 'en_proceso' ? (
                            <Play className="size-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="size-3.5" aria-hidden="true" />
                          )}
                          {next === 'en_proceso' ? 'Reanudar' : STATUS_META[next].label}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDelete(b.id)}
                        className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/12 hover:text-destructive"
                        aria-label={`Eliminar lote ${b.code}`}
                        title="Eliminar"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
