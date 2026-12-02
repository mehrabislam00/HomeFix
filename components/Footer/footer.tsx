"use client"
import { LocalizedText } from "@/components/i18n/localized-text"

import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react"

import { useLanguage } from "@/components/i18n/language-provider"
import { cn } from "@/lib/utils"
import type { MessageKey } from "@/lib/i18n"
import logo from "@/assets/Logo.png"

type FooterLink = { label: MessageKey; href: string }

const explore: FooterLink[] = [
  { label: "footer.allServices", href: "/services" },
  { label: "footer.aboutHomeFix", href: "/about" },
  { label: "footer.becomeTechnician", href: "/become-a-technician" },
  { label: "nav.signIn", href: "/login" },
]

/** Same category hrefs as PopularCategories / HeroVisual. */
const categories: FooterLink[] = [
  { label: "footer.acRepair", href: "/services?category=ac" },
  { label: "footer.refrigerator", href: "/services?category=fridge" },
  { label: "footer.washingMachine", href: "/services?category=washer" },
  { label: "footer.electrical", href: "/services?category=electrical" },
  { label: "footer.plumbing", href: "/services?category=plumbing" },
  { label: "footer.deviceRepair", href: "/services?category=devices" },
]

const contact: {
  icon: LucideIcon
  label: string
  href?: string
  translation?: MessageKey
}[] = [
  {
    icon: Mail,
    label: "support@homefix.com",
    href: "mailto:support@homefix.com",
  },
  { icon: Phone, label: "+880 1700 000000", href: "tel:+8801700000000" },
  { icon: MapPin, label: "Dhaka, Bangladesh", translation: "footer.location" },
]

const linkClass = cn(
  "inline-block rounded text-sm text-white/70 transition-all duration-200",
  "hover:translate-x-0.5 hover:text-white",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage",
  "motion-reduce:transition-none motion-reduce:hover:translate-x-0"
)

function LinkColumn({
  title,
  links,
}: {
  title: MessageKey
  links: FooterLink[]
}) {
  const { t } = useLanguage()

  return (
    <nav aria-label={t(title)}>
      <h3 className="font-[family-name:var(--font-manrope)] text-sm font-bold tracking-tight text-white">
        {t(title)}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className={linkClass}>
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative isolate overflow-hidden bg-forest text-white">
      {/* Sage light-pool, same language as the CTA banner */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 size-[380px] rounded-full bg-sage/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-14 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-8">
        {/* Brand */}
        <div className="max-w-xs">
          {/* brightness-0 + invert turns the logo into a white mark so the dark "Home" wordmark reads on forest */}
          <Link
            href="/"
            aria-label={t("nav.homeLabel")}
            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            <Image
              src={logo}
              alt="HomeFix"
              className="h-16 w-auto object-contain brightness-0 invert transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {t("footer.tagline")}
          </p>
        </div>

        <LinkColumn title="footer.explore" links={explore} />
        <LinkColumn title="footer.categories" links={categories} />

        {/* Contact */}
        <div>
          <h3 className="font-[family-name:var(--font-manrope)] text-sm font-bold tracking-tight text-white">
            {t("footer.contact")}
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {contact.map(({ icon: Icon, label, href, translation }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm text-white/70"
              >
                <Icon aria-hidden className="size-4 shrink-0 text-sage" />
                {href ? (
                  <a
                    href={href}
                    className="transition-colors duration-200 hover:text-white motion-reduce:transition-none"
                  >
                    {translation ? t(translation) : label}
                  </a>
                ) : (
                  <span>{translation ? t(translation) : label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/60 sm:flex-row sm:px-10">
          <p>
            © {new Date().getFullYear()}
            <LocalizedText text={" HomeFix. "} />
            {t("footer.rights")}
          </p>
          <p>{t("home.tagline")}.</p>
        </div>
      </div>
    </footer>
  )
}
