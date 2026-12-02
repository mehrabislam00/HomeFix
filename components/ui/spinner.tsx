"use client"

import { cn } from "cn"
import { Loader2Icon } from "lucide-react"
import { useLanguage } from "@/components/i18n/language-provider"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const { t } = useLanguage()

  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label={t("ui.spinner")}
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
