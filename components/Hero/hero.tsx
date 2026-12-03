"use client"

import Link from "next/link"
import { ArrowRight, Search, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { HeroVisual } from "@/components/Hero/hero-visual"
import { BlurFade } from "@/components/magic/blur-fade"
import { BorderBeam } from "@/components/magic/border-beam"
import { btn } from "@/lib/button-styles"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/components/i18n/language-provider"

export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 pt-16 pb-24 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-20">
      {/* ---------- Left: copy (one staggered entrance) ---------- */}
      <div className="flex flex-col items-start">
        <BlurFade delay={0}>
          <Badge
            variant="outline"
            className="h-8 gap-2 rounded-full border-line-strong/60 bg-surface px-3.5 text-xs leading-none font-semibold text-forest"
          >
            <Sparkles className="size-3.5 text-sage" />
            {t("home.tagline")}
          </Badge>
        </BlurFade>

        <BlurFade delay={0.08} blur={8} className="mt-6 w-full min-w-0">
          <h1 className="max-w-full text-balance font-[family-name:var(--font-manrope)] text-[clamp(2.5rem,12vw,3rem)] leading-[1.04] font-extrabold tracking-tight text-forest sm:text-6xl xl:text-[4.25rem]">
            {t("home.heroTitle")}
            <br />
            <span className="shiny-text">
              {t("home.heroSubtitle").split(" ")[0]}
            </span>{" "}
            {t("home.heroSubtitle").split(" ").slice(1).join(" ")}
          </h1>
        </BlurFade>

        <BlurFade delay={0.16} blur={6}>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            {t("home.heroDescription")}
          </p>
        </BlurFade>

        {/* Search — white field, strong border, travelling border beam */}
        <BlurFade delay={0.24} className="mt-9 w-full max-w-[540px]">
          <form
            action="/services"
            role="search"
            className="relative flex h-16 w-full items-center gap-2 rounded-2xl border border-line-strong bg-surface py-2 pr-2 pl-5 shadow-[0_10px_30px_-12px_rgba(38,58,50,0.30)] transition focus-within:border-sage focus-within:ring-4 focus-within:ring-sage/20"
          >
            <BorderBeam />
            <Search className="size-5 shrink-0 text-forest" aria-hidden />
            <Input
              name="q"
              aria-label={t("home.searchPlaceholder")}
              placeholder={t("home.searchPlaceholder")}
              className="h-full flex-1 border-0 bg-transparent px-1 text-base text-ink shadow-none placeholder:text-ink-soft/70 focus-visible:ring-0"
            />
            <Button
              type="submit"
              className={cn(
                btn.md,
                btn.primary,
                "shine relative h-12 overflow-hidden px-6"
              )}
            >
              {t("home.search")}
            </Button>
          </form>
        </BlurFade>

        {/* CTAs */}
        <BlurFade delay={0.32} className="mt-6">
          <div className="flex flex-wrap gap-3">
            <Button
              className={cn(
                btn.lg,
                btn.primary,
                "shine relative overflow-hidden"
              )}
              asChild
            >
              <Link href="/services">
                {t("home.exploreServices")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button
              variant="outline"
              className={cn(btn.lg, btn.outline, "bg-surface hover:bg-field")}
              asChild
            >
              <Link href="/become-a-technician">
                {t("home.becomeTechnician")}
              </Link>
            </Button>
          </div>
        </BlurFade>
      </div>

      {/* ---------- Right: visual ---------- */}
      <HeroVisual />
    </section>
  )
}
