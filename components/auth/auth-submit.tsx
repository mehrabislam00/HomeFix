import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { btn } from "@/lib/button-styles"
import { cn } from "@/lib/utils"
import { LocalizedText } from "@/components/i18n/localized-text"

export function AuthSubmit({
  pending,
  disabled = false,
  pendingLabel,
  children,
}: {
  pending: boolean
  disabled?: boolean
  pendingLabel?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Button
      type="submit"
      disabled={pending || disabled}
      aria-busy={pending}
      className={cn(
        btn.lg,
        btn.primary,
        "shine relative h-12 w-full overflow-hidden text-base"
      )}
    >
      {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
      <span aria-live="polite">
        {pending ? (pendingLabel ?? children) : children}
      </span>
    </Button>
  )
}

export function AuthError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p
      role="alert"
      className="rounded-xl border border-status-rejected-fg/20 bg-status-rejected-bg px-4 py-3 text-sm font-medium text-status-rejected-fg"
    >
      <LocalizedText text={message} />
    </p>
  )
}
