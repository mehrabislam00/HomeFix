import type { Metadata } from "next"
import { Inter, Manrope, Noto_Sans_Bengali } from "next/font/google"
import { Toaster } from "@/components/ui/toast"
import { LanguageProvider } from "@/components/i18n/language-provider"
import { cookies } from "next/headers"
import type { Locale } from "@/lib/i18n"
import "./globals.css"
import { localizedMetadata } from "@/lib/localized-metadata"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })
const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bengali",
})

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({
    title: "HomeFix — Expert repairs. Trusted technicians.",
    description:
      "Book reliable professionals for your home appliances, electrical and plumbing needs.",
  })
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const savedLanguage = (await cookies()).get("homefix-language")?.value
  const locale: Locale = savedLanguage === "en" ? "en" : "bn"

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${manrope.variable} ${bengali.variable}`}
    >
      {/* inter.className sets font-family directly, so it works regardless of Tailwind font config */}
      <body className={`${inter.className} bg-ivory text-ink antialiased`}>
        <LanguageProvider initialLocale={locale}>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  )
}
