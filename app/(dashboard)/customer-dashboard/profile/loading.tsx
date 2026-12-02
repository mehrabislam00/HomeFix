"use client"

import { LocalizedText } from "@/components/i18n/localized-text"
import { useLanguage } from "@/components/i18n/language-provider"
import { translateText } from "@/lib/i18n"

export default function ProfileLoading() {
  const { locale } = useLanguage()

  return (
    <div
      role="status"
      aria-label={translateText(locale, "Loading profile")}
      className="flex min-h-64 items-center justify-center rounded-[1.75rem] border border-line bg-surface/70 text-sm font-medium text-ink-soft"
    >
      <LocalizedText text={"\n      Loading your profile...\n    "} />
    </div>
  )
}
