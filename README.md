# Zona Nea Latin Lounge — La Casa del Perreo

Website for **Zona Nea Latin Lounge** · 434 N Virginia St, Reno, NV · 21+ · Thu–Sun.
Static site (HTML/CSS/JS) + one Vercel serverless function for the event inquiry form. No build step.
English / Spanish toggle built in.

## Deploy (Vercel)
1. Import this repo in Vercel → Framework preset: **Other** → Deploy.
2. Event inquiry email — Project → Settings → Environment Variables:
   - `RESEND_API_KEY` — from resend.com
   - `CONTACT_TO_EMAIL` *(optional)* — club inbox; defaults to `zona.nea.nvops@gmail.com` (comma-separate for several)
   - `CONTACT_FROM_EMAIL` *(optional)* — e.g. `Zona Nea Latin Lounge <events@yourdomain.com>` once a domain is verified in Resend
   Until `RESEND_API_KEY` is set, the form tells visitors to email zona.nea.nvops@gmail.com or DM @zonaneareno.

The site takes **event inquiries only** — no table reservations. VIP tables are first come, first served.

## Add a night to the calendar
Edit **`js/data/events.js`** → copy the template at the bottom of `ZONA_EVENTS`, fill in date, title, theme, DJs, doors, flyer. Commit — Vercel redeploys.
- Promotional flyers belong here (they show in the event pop-up), not in the gallery.
- `ZONA_WEEKLY` fills every Thu–Sun that has no special event.
- Put flyers in `assets/img/`.

## Menus & dress code
The menu boards live in `assets/menus/` — `cocktail-menu`, `shots-menu`, `bottle-service-menu`, `dress-code`
(each has a full-size `.jpg` and a smaller `-thumb.jpg`). To update one, replace both files with the same names
(about 1060×1484 for the full image, 560 wide for the thumb). The dress-code rules are also written out as text
in the `#dress-code` section of `index.html` (Spanish in `js/i18n.js`, keys `dc.*`) — update those too if the rules change.

## Videos
Drop `my-video.mp4` + a cover `my-video.jpg` into `assets/reels/`, then add a line at the top of **`js/data/reels.js`**.
Videos tagged `Flyer` are kept out of the gallery. Keep videos under ~8 MB (720p or 540p H.264).

## Gallery photos
The gallery is a one-row slider (tabs: All · The Nights · The Venue · In Motion).
Add the image to `assets/img/` and copy a `<figure class="gal-item">` inside `#gallery-grid` in `index.html`
(`data-cat` = `nights` or `venue`). Videos from `js/data/reels.js` are mixed in automatically under In Motion.

## Tropical leaves & hero background
- Hero + age gate background: `assets/img/jungle-bg-desktop.webp` (landscape) and `jungle-bg-mobile.webp` (portrait, used on phones / tall screens) —
  the client's mixed-tropical artwork (Monstera, Kentia & Areca palms, Bird of Paradise) on black-and-gold marble.
- `assets/img/jungle-left.webp` / `jungle-right.webp` — transparent leaf clusters cut from that artwork, used by
  `<span class="jungle jungle-l|jungle-r …">` in the sections and the mobile menu.

## Logo
The entry-screen logo is an inline SVG (`assets/img/logo-zona-nea.svg`, copied inline into `index.html`) so it stays sharp at any zoom.
Letters and "Latin Lounge" are vector; the palms/flourishes are `assets/img/logo-art.webp`.
