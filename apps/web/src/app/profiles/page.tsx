import { Suspense } from "react";
import { ProfilesView } from "./ProfilesView";

export const metadata = { title: "Browse Profiles — KalyanMithra" };

export default function ProfilesPage() {
  return (
    <Suspense>
      <ProfilesView />
    </Suspense>
  );
}
