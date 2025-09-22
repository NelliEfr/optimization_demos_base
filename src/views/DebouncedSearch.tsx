import { debounce } from '@/shared/debounce'
import React from 'react'

function fakeApi(q: string) {
  return new Promise<string[]>(resolve => {
    const data = Array.from({ length: 50 }, (_, i) => `${q}-${i + 1}`)
    setTimeout(() => resolve(data), 150 + Math.random() * 200)
  })
}

export default function DebouncedSearch() {
  const [q, setQ] = React.useState('')
  const [results, setResults] = React.useState<string[]>([])
  const [calls, setCalls] = React.useState(0)

  const searchRaw = debounce(async (qq: string) => {
    setCalls(c => c + 1)
    const res = await fakeApi(qq)
    setResults(res)
  }, 300)

  return (
    <div>
      <h2>DebouncedSearch: мемоизация debounce (useCallback)</h2>
      <p className="muted">
        Кейс: поле поиска с дебаунсом. Стабильный колбэк исключает лишние отмены/пересоздания обработчика и лишние вызовы.
      </p>
      <div className="card row">
        <label>Поиск: <input value={q} onChange={e => {
          const v = e.target.value
          setQ(v)
            ; (searchRaw)(v)
        }} placeholder="начните печатать…" /></label>
        <span className="chip">API calls: {calls}</span>
      </div>

      <div className="card">
        <h3>Результаты</h3>
        <ul className="mono">
          {results.slice(0, 20).map(x => <li key={x}>{x}</li>)}
        </ul>
        <p className="muted">Сравните количество вызовов API при быстром вводе с включенным/выключенным useCallback.</p>
      </div>
    </div>
  )
}