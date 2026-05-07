import NavbarMenu from "./NavbarMenu"
import SearchMenu from "./SearchMenu"

type Props = {
  handleDebouncedSearch(value: string): void
  handleToggleMobileMenu(): void
}

export default function Header({
  handleDebouncedSearch,
  handleToggleMobileMenu,
}: Props) {
  return (
    <>
      <header>
        <div className="container">
          <SearchMenu
            handleDebouncedSearch={handleDebouncedSearch}
            handleToggleMobileMenu={handleToggleMobileMenu}
          />
        </div>
      </header>
      <NavbarMenu />
    </>
  )
}
