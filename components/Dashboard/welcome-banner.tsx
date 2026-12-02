"use client"

import { LocalizedText } from "@/components/i18n/localized-text"
import { useLanguage } from "@/components/i18n/language-provider"
import Link from "next/link"
import { Search } from "lucide-react"

import { BlurFade } from "@/components/magic/blur-fade"
import { Button } from "@/components/ui/button"
import { btn } from "@/lib/button-styles"
import { cn } from "@/lib/utils"

export function WelcomeBanner({
  firstName,
  date,
  subtitle = "Here's what's happening with your home services.",
  action,
}: {
  firstName: string
  date: Date
  /** Line under the heading. */
  subtitle?: string
  /** Replaces the default "Book a service" button (customer dashboard). */
  action?: React.ReactNode
}) {
  const { locale } = useLanguage()
  const dateLabel = new Intl.DateTimeFormat(
    locale === "bn" ? "bn-BD" : "en-US",
    { weekday: "long", month: "long", day: "numeric" }
  ).format(date)

  return (
    <BlurFade y={16}>
      <section className="relative flex flex-col gap-6 overflow-hidden rounded-[2rem] border border-white/10 bg-forest px-6 py-8 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_30px_70px_-36px_rgb(38_58_50/0.6)] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-16 size-[360px] rounded-full bg-sage/30 blur-3xl" />
          <div className="absolute -bottom-28 left-1/3 size-[260px] rounded-full bg-muted-sage/15 blur-3xl" />
          <div className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)] [background-size:24px_24px]" />
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
            <span aria-hidden className="size-1.5 rounded-full bg-sage" />
            {dateLabel}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <LocalizedText text={"\r\n            Welcome back, "} />
            {firstName}!
          </h1>
          <p className="mt-2 text-base text-white/75">
            <LocalizedText text={subtitle} />
          </p>
        </div>

        {action ?? (
          <Button
            className={cn(
              btn.lg,
              "shine relative shrink-0 self-start overflow-hidden bg-ivory text-forest hover:bg-white sm:self-auto"
            )}
            asChild
          >
            <Link href="/services">
              <Search aria-hidden className="size-4" />
              <LocalizedText
                text={"\r\n              Book a service\r\n            "}
              />
            </Link>
          </Button>
        )}
      </section>
    </BlurFade>
  )
}
