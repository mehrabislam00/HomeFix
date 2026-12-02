import { LocalizedText } from "@/components/i18n/localized-text"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-labelledby="dashboard-loading-label"
      className="mx-auto flex min-h-[50vh] max-w-[1440px] flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10"
    >
      <span id="dashboard-loading-label" className="sr-only">
        <LocalizedText messageKey="dashboard.loadingDashboard" />
      </span>
      <Skeleton className="h-10 w-56 rounded-xl bg-forest/10" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-32 rounded-3xl bg-forest/10" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Skeleton className="h-72 rounded-3xl bg-forest/10" />
        <Skeleton className="h-72 rounded-3xl bg-forest/10" />
      </div>
    </div>
  )
}
