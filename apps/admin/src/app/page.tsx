import { BadgeCheck, Bell, CreditCard, Flag, LayoutDashboard, Users } from "lucide-react";

const nav = [
  { label: "Dashboard", Icon: LayoutDashboard },
  { label: "Profiles", Icon: Users },
  { label: "Verification", Icon: BadgeCheck },
  { label: "Reports", Icon: Flag },
  { label: "Payments", Icon: CreditCard },
  { label: "Notifications", Icon: Bell },
];

const cards = ["New registrations", "Pending verification", "Active members", "Reported profiles"];

// Phase 1: shell only. Data, auth and actions arrive with the backend.
export default function AdminHome() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 bg-brand-dark p-5 text-white md:block">
        <p className="text-lg font-bold">kalyanmithra admin</p>
        <nav className="mt-8 space-y-1">
          {nav.map(({ label, Icon }, i) => (
            <span
              key={label}
              className={`flex items-center gap-3 rounded-[2px] px-3 py-2 text-sm ${i === 0 ? "bg-white/15" : "text-white/75"}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </span>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Admin panel placeholder — wired up in Phase 3.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c} className="rounded-[2px] border border-line bg-white p-5">
              <p className="text-sm text-muted">{c}</p>
              <p className="mt-2 text-2xl font-bold text-brand">—</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
