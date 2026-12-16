"use client";

import { useSearchParams } from "next/navigation";

const labels: Record<string, string> = {
  lookingFor: "Looking for",
  age: "Age",
  religion: "Religion",
  community: "Community",
  location: "Location",
};

export function SearchFilters() {
  const params = useSearchParams();
  const chosen = Object.entries(labels)
    .map(([k, label]) => ({ label, value: params.get(k) }))
    .filter((x): x is { label: string; value: string } => !!x.value);

  return (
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
  );
}
