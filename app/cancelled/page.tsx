import type { Metadata } from "next"

import { PaymentResultCard } from "@/components/Dashboard/payment-result-card"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Payment cancelled — HomeFix" })
}

export default function PaymentCancelled() {
  return <PaymentResultCard state="cancelled" />
}
