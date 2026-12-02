"use client"

import { useLanguage } from "@/components/i18n/language-provider"
import { formatBDT } from "@/lib/utils"

export function LocalizedBDT({ amount }: { amount: number }) {
  const { locale } = useLanguage()
  return formatBDT(amount, locale)
}
