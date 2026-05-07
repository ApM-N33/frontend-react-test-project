import Logotype from "../../assets/icons/Logotype.svg?react"
import Close from "../../assets/icons/Close.svg?react"
import DropdownItem from "./DropdownItem"
import { dropdownItems } from "./dropdownItems"
import { cn } from "../../shared/libs/cn"

type Props = {
  handleToggleMobileMenu(): void
  isActiveMobileMenu: boolean
}

export default function MobileMenu({
  handleToggleMobileMenu,
  isActiveMobileMenu,
}: Props) {
  return (
    <nav
      className={cn(
        "mobile-menu fixed z-[50] inset-0 w-full h-dvh",
        isActiveMobileMenu ? "is-active" : "",
      )}
    >
      <div
        className="absolute inset-0 w-full h-full bg-gray-second/55"
        onClick={handleToggleMobileMenu}
      ></div>
      <div className="max-w-[320px] w-full h-full relative bg-white">
        <div className="flex justify-between items-center border-b border-b-gray-first p-[32px_20px_25.5px]">
          <Logotype className="w-[161px] h-[24px]" />
          <button onClick={handleToggleMobileMenu}>
            <Close className="w-[18.36px] aspect-square" />
          </button>
        </div>
        <ul className="flex flex-col items-start p-[29px_20px] gap-4">
          {dropdownItems.map((dropdownItem, index) => (
            <DropdownItem
              key={dropdownItem.id}
              dropdownItem={dropdownItem}
              className={cn(
                "pt-0 pb-4 w-full",
                index !== dropdownItems.length - 1 &&
                  "border-b border-b-gray-first",
              )}
            />
          ))}
        </ul>
      </div>
    </nav>
  )
}
