import { getRandomId } from "../../shared/utils/helpers/getRandomId"
import arrowIcon from "../../assets/icons/Path.svg?react"
import type React from "react"
import type { SVGProps } from "react"

export type TDropdownItemChildren = {
  id: string
  label: string
  arrowIcon: React.FC<SVGProps<SVGSVGElement>>
}

export type TDropdownItem = {
  id: string
  label: string
  arrowIcon?: React.FC<SVGProps<SVGSVGElement>>
  dropdownItemChildrens?: TDropdownItemChildren[]
}

export const dropdownItems: TDropdownItem[] = [
  {
    id: getRandomId(),
    label: "Demos",
    arrowIcon,
  },
  {
    id: getRandomId(),
    label: "Post",
    arrowIcon,
    dropdownItemChildrens: [
      {
        id: getRandomId(),
        label: "Post Header",
        arrowIcon,
      },
      {
        id: getRandomId(),
        label: "Post Layout",
        arrowIcon,
      },
      {
        id: getRandomId(),
        label: "Share Buttons",
        arrowIcon,
      },
      {
        id: getRandomId(),
        label: "Gallery Post",
        arrowIcon,
      },
      {
        id: getRandomId(),
        label: "Video Post",
        arrowIcon,
      },
    ],
  },
  {
    id: getRandomId(),
    label: "Features",
    arrowIcon,
  },
  {
    id: getRandomId(),
    label: "Categories",
    arrowIcon,
  },
  {
    id: getRandomId(),
    label: "Shop",
    arrowIcon,
  },
  {
    id: getRandomId(),
    label: "Buy Now",
  },
]
