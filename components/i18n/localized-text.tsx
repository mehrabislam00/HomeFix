"use client"

import { useLanguage } from "@/components/i18n/language-provider"
import { translateText, type MessageKey } from "@/lib/i18n"

function normalizeText(text: string) {
  const normalized = text
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .split(/\r?\n/)
    .map((line, index, lines) => {
      let normalized = line
      if (index > 0) normalized = normalized.replace(/^\s+/, "")
      if (index < lines.length - 1) normalized = normalized.replace(/\s+$/, "")
      return normalized
    })
    .filter(Boolean)
    .join(" ")
  const leading = normalized.match(/^\s*/)?.[0] ?? ""
  const trailing = normalized.match(/\s*$/)?.[0] ?? ""
  const contentEnd = normalized.length - trailing.length
  const content = normalized.slice(leading.length, contentEnd)
  return content ? `${leading}${content}${trailing}` : normalized
}

export function LocalizedText({
  messageKey,
  text,
}: {
  messageKey?: MessageKey
  text?: string
}) {
  const { locale, t } = useLanguage()
  if (messageKey) return t(messageKey)
  return text === undefined ? null : translateText(locale, normalizeText(text))
}
