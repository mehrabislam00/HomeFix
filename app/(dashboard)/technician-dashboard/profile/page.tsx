import { ProfilePage } from "@/components/Dashboard/profile-page"
import type { Metadata } from "next"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Profile — HomeFix Technician" })
}

const Profile = () => <ProfilePage role="technician" />

export default Profile
