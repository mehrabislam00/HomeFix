import type { Metadata } from "next"

import { PageHeader } from "@/components/Dashboard/page-header"
import { AddServiceForm } from "@/components/Technician/add-service-form"
import { createTechnicianService } from "@/lib/Action/service-actions"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Add Service — HomeFix Technician" })
}

const AddService = () => (
  <div className="flex flex-col gap-6">
    <PageHeader
      title="Add a new service"
      description="Describe what you offer. Our team reviews every listing before it goes live."
    />
    <AddServiceForm onSubmit={createTechnicianService} />
  </div>
)

export default AddService
