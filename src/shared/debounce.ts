export function debounce<T extends (...args: any[]) => any>(fn: T, wait = 300) {
  let t: number | undefined
  return (...args: Parameters<T>) => {
    clearTimeout(t)
    t = window.setTimeout(() => fn(...args), wait)
  }
}