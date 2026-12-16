import { Suspense } from "react";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { SearchFilters } from "./SearchFilters";

export const metadata = { title: "Search Profiles — KalyanMithra" };

export default function SearchPage() {
  return (
    <ComingSoon
      title="Search Results"
      note="Profile search goes live in Phase 2. Your filters are captured below and will power real results."
    >
      <Suspense>
        <SearchFilters />
      </Suspense>
    </ComingSoon>
  );
}
