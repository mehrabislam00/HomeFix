export { cn } from "cn"

export function formatBDT(amount: number, locale: "bn" | "en" = "en") {
  return `৳${new Intl.NumberFormat("en-US", {
    ...(locale === "bn" ? { numberingSystem: "beng" } : {}),
    maximumFractionDigits: 2,
  }).format(amount)}`
}
