'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LINES, PRODUCTS, SHIFTS, type Batch, type Priority, type Shift } from '@/lib/batches'

interface BatchFormProps {
  nextCode: string
  onSubmit: (batch: Omit<Batch, 'id' | 'code' | 'produced' | 'status'>) => void
}

type Errors = Partial<Record<'product' | 'line' | 'target' | 'operator' | 'startDate', string>>

const today = () => new Date().toISOString().slice(0, 10)

const fieldClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive'

export function BatchForm({ nextCode, onSubmit }: BatchFormProps) {
  const [product, setProduct] = useState('')
  const [line, setLine] = useState('')
  const [target, setTarget] = useState('')
  const [shift, setShift] = useState<Shift>('Mañana')
  const [operator, setOperator] = useState('')
  const [priority, setPriority] = useState<Priority>('media')
  const [startDate, setStartDate] = useState(today)
  const [errors, setErrors] = useState<Errors>({})
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    const qty = Number(target)
    if (!product) next.product = 'Selecciona un producto.'
    if (!line) next.line = 'Selecciona una línea.'
    if (!Number.isInteger(qty) || qty <= 0 || qty > 100000) next.target = 'Ingresa un entero entre 1 y 100,000.'
    if (operator.trim().length < 3) next.operator = 'Ingresa el nombre del operador.'
    if (!startDate) next.startDate = 'Selecciona una fecha.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setSuccess(null)
      return
    }

    onSubmit({ product, line, target: qty, shift, operator: operator.trim(), priority, startDate })
    setSuccess(nextCode)
    setProduct('')
    setLine('')
    setTarget('')
    setOperator('')
    setPriority('media')
  }

  return (
    <form
      id="registro"
      onSubmit={handleSubmit}
      noValidate
      className="grid scroll-mt-20 gap-5 rounded-xl border border-border bg-card p-5 md:grid-cols-2 2xl:grid-cols-1"
      aria-labelledby="form-title"
    >
      <div className="md:col-span-2 2xl:col-span-1">
        <h3 id="form-title" className="text-lg font-semibold">
          Registrar nuevo lote
        </h3>
        <p className="text-sm text-muted-foreground">
          Código asignado: <span className="font-mono text-primary">{nextCode}</span>
        </p>
      </div>

      <Field label="Producto" id="product" error={errors.product}>
        <select
          id="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={fieldClass}
          aria-invalid={!!errors.product}
          aria-describedby={errors.product ? 'product-error' : undefined}
        >
          <option value="">Seleccionar producto</option>
          {PRODUCTS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </Field>

      <Field label="Línea de producción" id="line" error={errors.line}>
        <select
          id="line"
          value={line}
          onChange={(e) => setLine(e.target.value)}
          className={fieldClass}
          aria-invalid={!!errors.line}
          aria-describedby={errors.line ? 'line-error' : undefined}
        >
          <option value="">Seleccionar línea</option>
          {LINES.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2 md:col-span-2 2xl:col-span-1">
        <Field label="Cantidad objetivo" id="target" error={errors.target}>
          <input
            id="target"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Ej. 1000"
            className={cn(fieldClass, 'font-mono')}
            aria-invalid={!!errors.target}
            aria-describedby={errors.target ? 'target-error' : undefined}
          />
        </Field>
        <Field label="Fecha de inicio" id="startDate" error={errors.startDate}>
          <input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={cn(fieldClass, '[color-scheme:dark]')}
            aria-invalid={!!errors.startDate}
            aria-describedby={errors.startDate ? 'startDate-error' : undefined}
          />
        </Field>
      </div>

      <Field label="Operador responsable" id="operator" error={errors.operator}>
        <input
          id="operator"
          type="text"
          autoComplete="name"
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          placeholder="Nombre y apellido"
          className={fieldClass}
          aria-invalid={!!errors.operator}
          aria-describedby={errors.operator ? 'operator-error' : undefined}
        />
      </Field>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Turno</legend>
        <div className="grid grid-cols-3 gap-2">
          {SHIFTS.map((s) => (
            <label
              key={s}
              className={cn(
                'flex h-9 cursor-pointer items-center justify-center rounded-md border text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring',
                shift === s ? 'border-primary bg-primary/12 text-primary' : 'border-input hover:bg-accent',
              )}
            >
              <input type="radio" name="shift" value={s} checked={shift === s} onChange={() => setShift(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Prioridad</legend>
        <div className="grid grid-cols-3 gap-2">
          {(['alta', 'media', 'baja'] as Priority[]).map((p) => (
            <label
              key={p}
              className={cn(
                'flex h-9 cursor-pointer items-center justify-center rounded-md border text-sm capitalize transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring',
                priority === p ? 'border-primary bg-primary/12 text-primary' : 'border-input hover:bg-accent',
              )}
            >
              <input type="radio" name="priority" value={p} checked={priority === p} onChange={() => setPriority(p)} className="sr-only" />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary text-sm md:col-span-2 2xl:col-span-1 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Plus className="size-4" aria-hidden="true" />
        Registrar lote
      </button>

      <p aria-live="polite" className="min-h-5 text-sm md:col-span-2 2xl:col-span-1">
        {success && (
          <span className="flex items-center gap-2 text-success">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Lote <span className="font-mono">{success}</span> registrado correctamente.
          </span>
        )}
      </p>
    </form>
  )
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string
  id: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
