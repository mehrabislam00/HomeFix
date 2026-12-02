import { cookies } from "next/headers"
import type { Metadata } from "next"

import { translateText, type Locale } from "@/lib/i18n"

export async function localizedMetadata(
  metadata: Metadata
): Promise<Metadata> {
  const savedLanguage = (await cookies()).get("homefix-language")?.value
  const locale: Locale = savedLanguage === "en" ? "en" : "bn"

  return {
    ...metadata,
    title:
      typeof metadata.title === "string"
        ? translateText(locale, metadata.title)
        : metadata.title,
    description:
      typeof metadata.description === "string"
        ? translateText(locale, metadata.description)
        : metadata.description,
  }
}
