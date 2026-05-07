import { useEffect, useRef } from "react"

type DebounceCallback = (...args: any) => any

export function useDebounce<T extends DebounceCallback>(
  callback: DebounceCallback,
  delay = 500,
) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const debounce = (...args: Parameters<T>) => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      callback(...args)
    }, delay)
  }

  const cancel = () => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }
  }

  useEffect(() => {
    return () => cancel()
  }, [])

  return {
    debounce,
    cancel,
  }
}
