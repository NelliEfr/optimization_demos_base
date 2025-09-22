import { useRef } from 'react'
export function useRenderCount(label?: string) {
  const ref = useRef(0)
  ref.current += 1
  return ref.current
}