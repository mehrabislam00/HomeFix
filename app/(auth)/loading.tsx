import { LocalizedText } from "@/components/i18n/localized-text"
import { Skeleton } from "@/components/ui/skeleton"

export default function AuthLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-4 py-10">
      <div
        role="status"
        aria-labelledby="auth-loading-label"
        className="glass-card w-full max-w-[460px] rounded-[1.75rem] p-6 sm:p-8"
      >
        <h1
          id="auth-loading-label"
          className="text-center font-[family-name:var(--font-manrope)] text-xl font-bold text-forest"
        >
          <LocalizedText messageKey="auth.preparing" />
        </h1>
        <div className="mt-6 flex flex-col gap-4">
          <Skeleton className="h-12 rounded-xl bg-forest/10" />
          <Skeleton className="h-12 rounded-xl bg-forest/10" />
          <Skeleton className="h-12 rounded-xl bg-forest/10" />
        </div>
      </div>
    </main>
  )
}
