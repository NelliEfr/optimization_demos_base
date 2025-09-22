import { useRenderCount } from '@/shared/useRenderCount';
import React from 'react';

type Row = { id: number; title: string }

const RowView = function RowView({ row, onDragStart, onDragOver, onDrop }: {
  row: Row
  onDragStart: (id: number) => void
  onDragOver: (id: number) => void
  onDrop: (id: number) => void
}) {
  const r = useRenderCount()
  return (
    <div draggable
      onDragStart={() => onDragStart(row.id)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(row.id) }}
      onDrop={() => onDrop(row.id)}
      className="row"
      style={{ justifyContent: 'space-between', border: '1px dashed #5555', borderRadius: 8, padding: 8, marginBottom: 8 }}>
      <span><b>#{row.id}</b> {row.title}</span>
      <span className="chip mono">r:{r}</span>
    </div>
  )
}

export default function DnDHandlers() {
  const [rows, setRows] = React.useState<Row[]>(() => Array.from({ length: 30 }, (_, i) => ({ id: i + 1, title: `Row ${i + 1}` })))
  const [active, setActive] = React.useState<number | null>(null)
  const [over, setOver] = React.useState<number | null>(null)

  const onDragStartRaw = (id: number) => setActive(id)
  const onDragOverRaw = (id: number) => setOver(id)
  const onDropRaw = (id: number) => {
    setOver(null); setActive(null)
    setRows(prev => {
      const a = active; if (!a) return prev
      const from = prev.findIndex(r => r.id === a)
      const to = prev.findIndex(r => r.id === id)
      const cp = prev.slice()
      const [moved] = cp.splice(from, 1)
      cp.splice(to, 0, moved)
      return cp
    })
  }

  const handlers = { onDragStart: onDragStartRaw, onDragOver: onDragOverRaw, onDrop: onDropRaw }

  return (
    <div>
      <h2>DnDHandlers: DnD + React.memo + useCallback</h2>
      <p className="muted">
        Кейс: sortable списки/kanban. Стабильные обработчики уменьшают шумные ререндеры у десятков строк.
      </p>
      <div className="card row">
        <span className="chip">active: {active ?? '—'}</span>
        <span className="chip">over: {over ?? '—'}</span>
      </div>

      <div className="card">
        {rows.map(row => (
          <RowView key={row.id} row={row} {...handlers} />
        ))}
      </div>
      <p className="muted">Перетаскивайте строки и наблюдайте счётчики ререндеров при ON/OFF.</p>
    </div>
  )
}