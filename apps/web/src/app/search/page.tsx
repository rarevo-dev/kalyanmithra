import { ComingSoon } from "@/components/ui/ComingSoon";

const labels: Record<string, string> = {
  lookingFor: "Looking for",
  age: "Age",
  religion: "Religion",
  community: "Community",
  location: "Location",
};

export const metadata = { title: "Search Profiles — KalyanMithra" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const chosen = Object.entries(labels)
    .map(([k, label]) => ({ label, value: params[k] }))
    .filter((x): x is { label: string; value: string } => typeof x.value === "string" && x.value.length > 0);

  return (
    <ComingSoon
      title="Search Results"
      note="Profile search goes live in Phase 2. Your filters are captured below and will power real results."
    >
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {chosen.length ? (
          chosen.map((c) => (
            <span key={c.label} className="rounded-card border border-line bg-white px-3 py-1.5 text-sm">
              <span className="text-muted">{c.label}:</span> <strong className="text-brand">{c.value}</strong>
            </span>
          ))
        ) : (
          <span className="text-sm text-muted">No filters selected — showing all profiles.</span>
        )}
      </div>
    </ComingSoon>
  );
}
