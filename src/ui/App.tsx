import React, { Suspense } from 'react'
import { Nav } from './Nav'

const CallbackChildren = React.lazy(() => import('../views/CallbackChildren'))
const DebouncedSearch = React.lazy(() => import('../views/DebouncedSearch'))
const DnDHandlers = React.lazy(() => import('../views/DnDHandlers'))


export const App: React.FC = () => {
  const [route, setRoute] = React.useState<string>(
    location.hash.replace('#', '') || 'expensive-list'
  )

  React.useEffect(() => {
    const onHash = () => setRoute(location.hash.replace('#', '') || 'expensive-list')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const render = () => {
    switch (route) {
      case 'callback-children': return <CallbackChildren />
      case 'debounced-search': return <DebouncedSearch />
      case 'dnd-handlers': return <DnDHandlers />
      default: return <CallbackChildren />
    }
  }

  return (
    <div className="wrap">
      <h1>useMemo / useCallback — живые демки</h1>
      <Nav route={route} />
      <Suspense fallback={<p>Загрузка…</p>}>
        {render()}
      </Suspense>
    </div>
  )
}