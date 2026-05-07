import { useEffect, useState } from "react"
import { useDocumentOverflow } from "../../shared/hooks/useDocumentOverflow"

export default function useMobileMenu() {
  const [isActiveMobileMenu, setActiveMobileMenu] = useState(false)
  useDocumentOverflow(isActiveMobileMenu)

  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth > 768
      if (isActiveMobileMenu && isDesktop) setActiveMobileMenu(false)
    }
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [isActiveMobileMenu])

  const handleToggleMobileMenu = () => {
    setActiveMobileMenu(!isActiveMobileMenu)
  }

  return {
    isActiveMobileMenu,
    handleToggleMobileMenu,
  }
}
