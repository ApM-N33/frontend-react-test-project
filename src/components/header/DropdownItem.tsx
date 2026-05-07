import type { TDropdownItem } from "./dropdownItems"
import DropdownItemChildren from "./DropdownItemChildren"
import { cn } from "../../shared/libs/cn"

type Props = {
  dropdownItem: TDropdownItem
  className?: string
}

export default function DropdownItem({ dropdownItem, className }: Props) {
  return (
    <li
      className={cn(
        "flex cursor-pointer gap-[5px] items-center relative group p-[21.5px_0_20px]",
        className,
      )}
    >
      <span className="font-medium leading-none">{dropdownItem.label}</span>
      {dropdownItem.arrowIcon && <dropdownItem.arrowIcon className="w-2 h-1" />}
      {dropdownItem.dropdownItemChildrens && (
        <ul
          className="p-5 w-[176px] hidden flex-col gap-2 z-10 bg-white absolute top-full
                     left-0 border border-gray-first group-hover:flex"
        >
          {dropdownItem.dropdownItemChildrens.map(
            (dropdownItemChildren, index) => (
              <DropdownItemChildren
                key={dropdownItemChildren.id}
                index={index}
                dropdownItem={dropdownItem}
                dropdownItemChildren={dropdownItemChildren}
              />
            ),
          )}
        </ul>
      )}
    </li>
  )
}


