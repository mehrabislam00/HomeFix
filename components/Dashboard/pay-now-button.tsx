"use client"
import { LocalizedText } from "@/components/i18n/localized-text"
import { LocalizedBDT } from "@/components/i18n/localized-bdt"

import { useState } from "react"
import { CreditCard } from "lucide-react"

import { startCustomerPayment } from "@/lib/Action/payment-actions"
import type { Booking } from "@/lib/dashboard-data"
import { btn } from "@/lib/button-styles"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const terminalStatuses = new Set(["rejected", "cancelled"])

export function PayNowButton({ booking }: { booking: Booking }) {
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState("")
  const [open, setOpen] = useState(false)

  if (booking.paymentStatus !== "unpaid") return null

  const canPay =
    !terminalStatuses.has(booking.status) &&
    ["accepted", "in_progress", "completed"].includes(booking.status)

  async function handlePay() {
    if (!canPay || pending) return
    setPending(true)
    setMessage("")
    try {
      const result = await startCustomerPayment(booking.id)
      if (!result.ok) {
        setMessage(result.error)
        return
      }
      setMessage("Opening secure checkout…")
      setOpen(false)
      window.location.assign(result.checkoutUrl)
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to start payment. Please try again."
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <div className="flex flex-col items-start gap-1">
        <Button
          type="button"
          disabled={!canPay || pending}
          onClick={() => setOpen(true)}
          aria-describedby={`payment-help-${booking.id}`}
          className={cn(btn.md, btn.primary)}
        >
          <CreditCard aria-hidden className="size-4" />
          <LocalizedText text={"\n          Pay Now\n        "} />
        </Button>
        <span
          id={`payment-help-${booking.id}`}
          aria-live="polite"
          className="max-w-52 text-xs text-ink-soft"
        >
          {message ? (
            <LocalizedText text={message} />
          ) : canPay ? (
            ""
          ) : terminalStatuses.has(booking.status) ? (
            <LocalizedText text="Unavailable for this booking" />
          ) : (
            <LocalizedText text="Available after technician acceptance" />
          )}
        </span>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <LocalizedText text={"Review your payment"} />
            </DialogTitle>
            <DialogDescription>
              <LocalizedText
                text={
                  "\n              Confirm the booking details before continuing to Stripe Checkout.\n            "
                }
              />
            </DialogDescription>
          </DialogHeader>
          <dl className="space-y-3 rounded-xl bg-muted/50 p-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                <LocalizedText text={"Service"} />
              </dt>
              <dd className="text-right font-medium">{booking.serviceTitle}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                <LocalizedText text={"Booking"} />
              </dt>
              <dd className="font-mono text-xs">{booking.id}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t pt-3 font-semibold">
              <dt>
                <LocalizedText text={"Total in BDT"} />
              </dt>
              <dd>
                <LocalizedBDT
                  amount={booking.finalAmount ?? booking.estimate}
                />
              </dd>
            </div>
          </dl>
          {message && (
            <p role="alert" className="text-sm text-status-rejected-fg">
              <LocalizedText text={message} />
            </p>
          )}
          <DialogFooter>
            <Button
              type="button"
              disabled={pending}
              onClick={() => setOpen(false)}
              className={cn(btn.md, btn.secondary)}
            >
              <LocalizedText text={"\n              Cancel\n            "} />
            </Button>
            <Button
              type="button"
              disabled={pending}
              onClick={handlePay}
              className={cn(btn.md, btn.primary)}
            >
              <CreditCard aria-hidden className="size-4" />
              <LocalizedText
                text={pending ? "Please wait…" : "Continue to payment"}
              />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
