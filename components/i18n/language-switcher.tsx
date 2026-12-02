"use client"

import { useLanguage } from "@/components/i18n/language-provider"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="inline-flex h-9 shrink-0 items-center rounded-full border border-forest/10 bg-white/50 p-0.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.85)]"
    >
      {(["bn", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={locale === option}
          onClick={() => setLocale(option)}
          className={cn(
            "h-8 rounded-full px-2.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sage sm:px-3",
            locale === option
              ? "bg-forest text-white shadow-sm"
              : "text-ink-soft hover:bg-forest/10 hover:text-forest"
          )}
        >
          {option === "bn" ? "বাংলা" : "EN"}
        </button>
      ))}
    </div>
  )
}
