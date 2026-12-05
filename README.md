# Zona Nea Latin Lounge — La Casa del Perreo

Website for **Zona Nea Latin Lounge** · 434 N Virginia St, Reno, NV · 21+ · Thu–Sun.
Built with **Next.js (App Router) + Tailwind CSS v4 + TypeScript**. Event inquiries are emailed through **Gmail SMTP** (Nodemailer).
English / Spanish toggle built in.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in GMAIL_USER and GMAIL_APP_PASSWORD
npm run dev                  # http://localhost:3000
```
`npm run build && npm start` runs the production build.

## Email (Gmail SMTP)
The inquiry form posts to `app/api/contact/route.ts`, which sends:
1. the inquiry to the club inbox (reply-to = the guest), and
2. a short confirmation to the guest in the language they used (turn off with `SEND_AUTOREPLY=false`).

Environment variables (Vercel → Project → Settings → Environment Variables, or `.env.local`):
| Variable | |
|---|---|
| `GMAIL_USER` | Gmail address that sends the mail, e.g. `zona.nea.nvops@gmail.com` |
| `GMAIL_APP_PASSWORD` | 16-character **App password** for that account — Google Account → Security → 2-Step Verification (must be on) → App passwords |
| `CONTACT_TO_EMAIL` | *(optional)* where inquiries go; comma-separate for several. Default `zona.nea.nvops@gmail.com` |
| `CONTACT_FROM_NAME` | *(optional)* sender name. Default `Zona Nea Latin Lounge` |
| `SEND_AUTOREPLY` | *(optional)* `false` disables the guest confirmation |

Until the Gmail variables are set, the form tells visitors to email zona.nea.nvops@gmail.com or DM @zonaneareno.
The site takes **event inquiries only** — no table reservations. VIP tables are first come, first served.

## Deploy (Vercel)
Import the repo → Framework preset **Next.js** → add the environment variables above → Deploy.

## Project layout
- `app/layout.tsx` — metadata, fonts, structured data · `app/page.tsx` — the one-page site
- `app/legacy.css` — the original site stylesheet, unchanged (all visual design lives here)
- `app/globals.css` — Tailwind (theme + utilities, no preflight so it never overrides the design). Brand colors/fonts are available as utilities: `bg-onyx`, `text-gold`, `font-display`, …
- `components/` — `Sections.tsx` (static sections), `Nav`, `AgeGate`, `Gallery`, `Modals` (event, video, photo, menu and inquiry pop-ups), `ClientBits` (upcoming events, floating button)
- `lib/` — `events.ts`, `reels.ts`, `i18n.ts` (content), `schedule.ts`, `mailer.ts`
- `public/assets/` — images, menus, videos

## Add a night to the calendar
Edit **`lib/events.ts`** → copy the template at the bottom of `EVENTS`, fill in date, title, theme, DJs, doors, flyer. Commit — Vercel redeploys.
- Promotional flyers belong here (they show in the event pop-up), not in the gallery. Put flyers in `public/assets/img/` and reference them as `/assets/img/…`.
- `WEEKLY` fills every Thu–Sun that has no special event.

## Text & translations
English text is written in the components (inside `<T k="key">…</T>`). The Spanish version of each key is in `lib/i18n.ts`.
Change English in the component, Spanish in `lib/i18n.ts`.

## Menus & dress code
Menu boards live in `public/assets/menus/` — `cocktail-menu`, `shots-menu`, `bottle-service-menu`, `dress-code`
(each has a full-size `.jpg` and a smaller `-thumb.jpg`). Replace both files with the same names
(about 1060×1484 full, 560 wide thumb). The dress-code rules are also written out in `DressCode` in `components/Sections.tsx`
(Spanish keys `dc.*` in `lib/i18n.ts`).

## Videos
Drop `my-video.mp4` + a cover `my-video.jpg` into `public/assets/reels/`, then add a line at the top of **`lib/reels.ts`**.
Videos tagged `Flyer` are kept out of the gallery. Keep videos under ~8 MB (720p or 540p H.264).

## Gallery photos
One-row slider (tabs: All · The Nights · The Venue · In Motion). Add the image to `public/assets/img/` and a line to
`PHOTOS` in `components/Gallery.tsx` (`cat` = `nights` or `venue`). Videos from `lib/reels.ts` are mixed in automatically.

## Tropical leaves, hero & logo
- Hero + age gate background: `public/assets/img/hero-base-*.webp`, swaying leaves `hero-leaves-*.webp`; section leaf clusters `jungle-left/right.webp`.
- The entry-screen logo is an inline SVG (`components/logoMarkup.ts`, same as `public/assets/img/logo-zona-nea.svg`) so it stays sharp at any zoom.
