import { useRenderCount } from '@/shared/useRenderCount';
import React from 'react';

const ActionButton = function ActionButton({ onClick, label }: { onClick: () => void; label: string }) {
  const renders = useRenderCount()
  return (
    <button className="btn" onClick={onClick} title={`renders: ${renders}`}>
      {label} <span className="chip mono">r:{renders}</span>
    </button>
  )
}

export default function CallbackChildren() {
  const [count, setCount] = React.useState(0)
  const [text, setText] = React.useState('')

  const incRaw = () => setCount(c => c + 1)
  const resetRaw = () => setCount(0)

  return (
    <div>
      <h2>CallbackChildren: стабильные обработчики (useCallback)</h2>
      <p className="muted">
        Кейс: форма/панель с кучей кнопок, где часто меняется локальное состояние (ввод текста). <br />
        Задача: показать, как стабильные колбэки предотвращают лишние ререндеры React.memo-компонентов.
      </p>

      <div className="card row">
        <label>Текст: <input value={text} onChange={e => setText(e.target.value)} placeholder="Печатаем…" /></label>
        <span className="chip">counter: {count}</span>
      </div>

      <div className="card row">
        <ActionButton onClick={incRaw} label="Increment" />
        <ActionButton onClick={resetRaw} label="Reset" />
        <ActionButton onClick={() => alert('Neutral')} label="Neutral (inline)" />
      </div>

      <p className="muted">Наведите на кнопки — увидите счётчик их ререндеров. Печатайте в инпуте и переключайте useCallback.</p>
    </div>
  )
}