'use client'

import { useState } from 'react'
import { INITIAL_BATCHES, type Batch, type BatchStatus } from '@/lib/batches'
import { BatchForm } from './batch-form'
import { BatchTable } from './batch-table'
import { KpiStats } from './kpi-stats'

export function ProductionDashboard() {
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES)
  const [sequence, setSequence] = useState(418)
  const [highlightId, setHighlightId] = useState<string | null>(null)

  const nextCode = `LT-2026-${String(sequence).padStart(4, '0')}`

  const addBatch = (data: Omit<Batch, 'id' | 'code' | 'produced' | 'status'>) => {
    const id = crypto.randomUUID()
    setBatches((prev) => [{ ...data, id, code: nextCode, produced: 0, status: 'en_proceso' }, ...prev])
    setSequence((s) => s + 1)
    setHighlightId(id)
  }

  const changeStatus = (id: string, status: BatchStatus) =>
    setBatches((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status, produced: status === 'completado' ? b.target : b.produced } : b,
      ),
    )

  const deleteBatch = (id: string) => setBatches((prev) => prev.filter((b) => b.id !== id))

  return (
    <section id="lotes" aria-labelledby="dashboard-title" className="scroll-mt-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-primary">Panel de control</span>
          <h2 id="dashboard-title" className="text-balance text-3xl font-semibold tracking-tight">
            Producción en tiempo real
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Supervisa el avance de cada lote, actualiza su estado y registra nuevas órdenes de producción.
          </p>
        </div>

        <KpiStats batches={batches} />

        <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_380px]">
          <BatchTable
            batches={batches}
            highlightId={highlightId}
            onStatusChange={changeStatus}
            onDelete={deleteBatch}
          />
          <div className="2xl:sticky 2xl:top-20 2xl:self-start">
            <BatchForm nextCode={nextCode} onSubmit={addBatch} />
          </div>
        </div>
      </div>
    </section>
  )
}
