# KalyanMithra

Premium Indian matrimonial platform — monorepo.

| Path | What | Port |
|---|---|---|
| `apps/web` | Public website + (later) logged-in web app — Next.js, TypeScript, Tailwind v4, Lucide | 3000 |
| `apps/admin` | Admin panel shell (Phase 3) | 3001 |
| `packages/ui/theme.css` | Shared brand tokens (colours, 2px radius, fonts) | — |
| `docs/reference` | Design reference screenshot (not shipped) | — |

## Run

```bash
npm install
npm run dev          # website  → http://localhost:3000
npm run dev:admin    # admin    → http://localhost:3001
```

## Phase 1 status
- Homepage complete: all 14 sections, responsive, carousels, dropdowns, sticky header, mobile menu.
- Sample data lives in `apps/web/src/data/home.ts` (fictional names/IDs).
- Inner pages (`/login`, `/register`, `/profiles`, `/blog/...`) are "coming soon" placeholders; `/search` echoes the chosen filters.

## Before launch
- Replace sample photos with images you have rights to; success-story photos need the couples' consent.
- Profile previews keep photos blurred until login (privacy by default).

## Next phases
2. Backend: auth with WhatsApp/SMS OTP, profiles, search, interests, chat.
3. Admin: verification queue, reports, payments, notifications.
