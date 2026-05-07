import { useEffect, useRef, useState } from "react"

export function useStickyNav() {
  const nav = useRef<HTMLElement | null>(null)
  const lastScrollY = useRef(0)
  const scrollYAfterSticky = useRef(0)
  const navTop = useRef(0)
  const [navClassNameState, setNavClassNameState] = useState<
    "is-idle" | "is-hidden" | "is-show"
  >("is-idle")

  useEffect(() => {
    if (!nav.current) return

    const updateNavTop = () => {
      navTop.current = nav.current!.getBoundingClientRect().top + window.scrollY
    }
    updateNavTop()

    const header = nav.current.previousElementSibling
    const resizeObserver = new ResizeObserver(updateNavTop)
    if (header) resizeObserver.observe(header)

    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    if (!nav.current) return

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const isScrollingDown = currentScrollY > lastScrollY.current
      const isSticky = currentScrollY >= navTop.current

      if (!isSticky) {
        setNavClassNameState("is-idle")
        scrollYAfterSticky.current = 0
      } else if (isScrollingDown) {
        scrollYAfterSticky.current += currentScrollY - lastScrollY.current
        if (scrollYAfterSticky.current > 200) {
          setNavClassNameState("is-hidden")
        }
      } else {
        setNavClassNameState("is-show")
        scrollYAfterSticky.current = 0
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return {
    navClassNameState,
    nav,
  }
}
