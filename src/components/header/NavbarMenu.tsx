import DropdownItem from "./DropdownItem"
import { dropdownItems } from "./dropdownItems"
import { cn } from "../../shared/libs/cn"
import { useStickyNav } from "./useStickyNav"

export default function NavbarMenu() {
  const { nav, navClassNameState } = useStickyNav()

  return (
    <nav
      ref={nav}
      className={cn(
        "header-nav max-md:hidden sticky top-0 left-0 z-50 border-y flex justify-center border-y-gray-first bg-white",
        navClassNameState,
      )}
    >
      <div className="container flex justify-center">
        <ul className="flex items-center gap-8">
          {dropdownItems.map((dropdownItem) => (
            <DropdownItem
              key={dropdownItem.id}
              dropdownItem={dropdownItem}
            />
          ))}
        </ul>
      </div>
    </nav>
  )
}
