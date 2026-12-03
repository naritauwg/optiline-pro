export type BatchStatus = 'en_proceso' | 'pausado' | 'control_calidad' | 'completado' | 'detenido'
export type Priority = 'alta' | 'media' | 'baja'
export type Shift = 'Mañana' | 'Tarde' | 'Noche'

export interface Batch {
  id: string
  code: string
  product: string
  line: string
  target: number
  produced: number
  shift: Shift
  operator: string
  priority: Priority
  status: BatchStatus
  startDate: string
}

export const STATUS_META: Record<BatchStatus, { label: string; className: string; dot: string }> = {
  en_proceso: {
    label: 'En proceso',
    className: 'bg-success/12 text-success ring-success/25',
    dot: 'bg-success',
  },
  pausado: {
    label: 'Pausado',
    className: 'bg-warning/12 text-warning ring-warning/25',
    dot: 'bg-warning',
  },
  control_calidad: {
    label: 'Control calidad',
    className: 'bg-info/12 text-info ring-info/25',
    dot: 'bg-info',
  },
  completado: {
    label: 'Completado',
    className: 'bg-muted text-muted-foreground ring-border',
    dot: 'bg-muted-foreground',
  },
  detenido: {
    label: 'Detenido',
    className: 'bg-destructive/12 text-destructive ring-destructive/25',
    dot: 'bg-destructive',
  },
}

export const STATUS_FLOW: BatchStatus[] = ['en_proceso', 'control_calidad', 'completado']

export const LINES = ['Línea A1 · Ensamblaje', 'Línea A2 · Ensamblaje', 'Línea B1 · Mecanizado', 'Línea C1 · Empaque']
export const PRODUCTS = [
  'Carcasa de aluminio CX-200',
  'Eje de transmisión T-45',
  'Módulo de control MC-9',
  'Válvula hidráulica VH-12',
  'Panel de acero PS-3',
]
export const SHIFTS: Shift[] = ['Mañana', 'Tarde', 'Noche']

export const INITIAL_BATCHES: Batch[] = [
  {
    id: 'b1',
    code: 'LT-2026-0412',
    product: 'Carcasa de aluminio CX-200',
    line: 'Línea A1 · Ensamblaje',
    target: 1200,
    produced: 984,
    shift: 'Mañana',
    operator: 'María López',
    priority: 'alta',
    status: 'en_proceso',
    startDate: '2026-03-10',
  },
  {
    id: 'b2',
    code: 'LT-2026-0413',
    product: 'Eje de transmisión T-45',
    line: 'Línea B1 · Mecanizado',
    target: 640,
    produced: 640,
    shift: 'Noche',
    operator: 'Carlos Ruiz',
    priority: 'media',
    status: 'control_calidad',
    startDate: '2026-03-09',
  },
  {
    id: 'b3',
    code: 'LT-2026-0414',
    product: 'Módulo de control MC-9',
    line: 'Línea A2 · Ensamblaje',
    target: 900,
    produced: 312,
    shift: 'Tarde',
    operator: 'Ana Torres',
    priority: 'alta',
    status: 'pausado',
    startDate: '2026-03-11',
  },
  {
    id: 'b4',
    code: 'LT-2026-0415',
    product: 'Válvula hidráulica VH-12',
    line: 'Línea B1 · Mecanizado',
    target: 450,
    produced: 128,
    shift: 'Mañana',
    operator: 'Jorge Méndez',
    priority: 'baja',
    status: 'detenido',
    startDate: '2026-03-11',
  },
  {
    id: 'b5',
    code: 'LT-2026-0416',
    product: 'Panel de acero PS-3',
    line: 'Línea C1 · Empaque',
    target: 2000,
    produced: 2000,
    shift: 'Tarde',
    operator: 'Lucía Fernández',
    priority: 'media',
    status: 'completado',
    startDate: '2026-03-08',
  },
  {
    id: 'b6',
    code: 'LT-2026-0417',
    product: 'Carcasa de aluminio CX-200',
    line: 'Línea A2 · Ensamblaje',
    target: 800,
    produced: 455,
    shift: 'Noche',
    operator: 'Diego Ramírez',
    priority: 'media',
    status: 'en_proceso',
    startDate: '2026-03-11',
  },
]
