import { cn } from "../../shared/libs/cn"
import type { TDropdownItem, TDropdownItemChildren } from "./dropdownItems"

type Props = {
  dropdownItem: TDropdownItem
  dropdownItemChildren: TDropdownItemChildren
  index: number
}

export default function DropdownItemChildren({
  index,
  dropdownItemChildren,
  dropdownItem,
}: Props) {
  return (
    <li
      className={cn(
        "flex items-center justify-between transition-colors-[0.3s] hover:text-gray-second",
        dropdownItem.dropdownItemChildrens &&
          index !== dropdownItem.dropdownItemChildrens.length - 1 &&
          "border-b border-b-gray-first pb-2",
      )}
    >
      <span className="font-normal text-xs13 leading-none">
        {dropdownItemChildren.label}
      </span>
      {dropdownItemChildren.arrowIcon && (
        <dropdownItemChildren.arrowIcon className="w-[6.4px] h-[3.33px] -rotate-90" />
      )}
    </li>
  )
}
