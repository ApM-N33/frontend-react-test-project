import { REGEX } from "../../configs/regex"

export function normalizeString(str: string) {
  return str.trim().toLowerCase().replace(REGEX.invalidChars, "")
}
