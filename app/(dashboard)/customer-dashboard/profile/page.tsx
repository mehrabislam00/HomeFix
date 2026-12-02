import { ProfilePage } from "@/components/Dashboard/profile-page"
import type { Metadata } from "next"
import { localizedMetadata } from "@/lib/localized-metadata"

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata({ title: "Profile — HomeFix" })
}

const Profile = () => <ProfilePage role="customer" />

export default Profile
