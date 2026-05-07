import { useEffect } from "react"

export function useDocumentOverflow(initialValue: boolean) {
  useEffect(() => {
    if (initialValue) {
      document.documentElement.classList.add("is-overflowed")
    } else {
      document.documentElement.classList.remove("is-overflowed")
    }
    return () => {
      document.documentElement.classList.remove("is-overflowed")
    }
  }, [initialValue])
}
