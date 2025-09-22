import React from 'react'

const links = [
  ['callback-children', 'CallbackChildren: стабильные обработчики (useCallback)'],
  ['debounced-search', 'DebouncedSearch: мемоизация debounce (useCallback)'],
  ['dnd-handlers', 'DnDHandlers: DnD + React.memo + useCallback'],
] as const

export const Nav: React.FC<{ route: string }> = ({ route }) => {
  return (
    <div className="card" style={{ margin: '16px 0' }}>
      <div className="row" role="tablist" aria-label="Навигация по демкам">
        {links.map(([key, label]) => (
          <a key={key} href={`#${key}`} className="btn"
            aria-pressed={route === key} role="tab"
            title={label}>
            {label.split(':')[0]}
          </a>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 8 }}>Полные описания внутри каждой демки.</p>
    </div>
  )
}