import { useEffect, useRef, useState } from "react"

export function useStickyNav() {
  const nav = useRef<HTMLElement>(null)
  const navTop = useRef(0)
  const [navClassNameState, setNavClassNameState] = useState<
    "is-hidden" | "is-sticky" | "is-idle"
  >("is-idle")

  useEffect(() => {
    if (!nav.current) return

    const updateNavTop = () => {
      if (!nav.current) return
      navTop.current = nav.current.getBoundingClientRect().top
    }

    const observer = new ResizeObserver(updateNavTop)
    const header = nav.current.previousElementSibling

    if (header) observer.observe(header)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const isSticky = scrollY >= navTop.current

      if (isSticky) {
        if (scrollY >= 200 + navTop.current) {
          setNavClassNameState("is-hidden")
        } else {
          setNavClassNameState("is-sticky")
        }
      } else {
        setNavClassNameState("is-idle")
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return {
    nav,
    navClassNameState,
  }
}
