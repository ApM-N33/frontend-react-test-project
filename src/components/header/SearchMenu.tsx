import { useState } from "react"
import Logotype from "../../assets/icons/Logotype.svg?react"
import Burger from "../../assets/icons/Combined Shape.svg?react"
import SearchLogo from "../../assets/icons/W.svg?react"
import { cn } from "../../shared/libs/cn"

type Props = {
  handleDebouncedSearch(value: string): void
  handleToggleMobileMenu(): void
}

export default function SearchMenu({
  handleDebouncedSearch,
  handleToggleMobileMenu,
}: Props) {
  const [searchInputClassName, setSearchInputClassName] = useState<
    "is-active" | ""
  >("")

  return (
    <div className="flex overflow-hidden max-md:flex-wrap items-center p-[29px_0_25.5px] relative">
      <button
        className="max-md:block hidden"
        onClick={handleToggleMobileMenu}
      >
        <Burger className="w-[25px] h-[16.77px]" />
      </button>
      <Logotype className="mx-auto" />
      <div className="flex items-center gap-1.5 relative">
        <input
          className={cn(
            "max-md:hidden input input--search input--search-desktop border-b border-b-gray-first px-0 absolute right-6",
            searchInputClassName,
          )}
          type="search"
          placeholder="Search..."
          onChange={(e) => handleDebouncedSearch(e.target.value)}
        />
        <button
          type="button"
          onClick={() => {
            setSearchInputClassName((prev) => (prev === "" ? "is-active" : ""))
            handleDebouncedSearch("")
          }}
        >
          <SearchLogo className="size-4" />
        </button>
      </div>
      <input
        className={cn(
          `max-md:block basis-full hidden input input--search-mobile border-b border-b-gray-first px-0`,
          searchInputClassName,
        )}
        type="search"
        placeholder="Search..."
        onChange={(e) => handleDebouncedSearch(e.target.value)}
      />
    </div>
  )
}
