import { getOwnerProfile } from "@/lib/business/owner-profile";
import { ProfileMenu } from "./profile-menu";

export async function OwnerProfile() {
  const { businessName, email } = await getOwnerProfile();

  return <ProfileMenu businessName={businessName} email={email} />;
}
