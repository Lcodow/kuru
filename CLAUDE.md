# KURU web — design rules

These three rules apply to every page, section and component. Check new work against them before calling it done.

## 1. An active agent's colour outranks the theme

Wherever an agent (هم‌تیمی) is on screen and active — its avatar or figure, its chat, its card, its tab, its phone — that element uses **the agent's own colour**, not the theme accent.

- Set it with `style={{ ['--bot' as string]: bot.tint }}` on the element that wraps the agent. The rule in `src/app/(frontend)/styles/site.css` (`[style*="--bot"]`) then maps `--accent`, `--accent-strong`, `--accent-soft` and `--glow` to that colour for everything inside.
- Inside that element use only the accent tokens (`var(--accent)`, `var(--accent-strong)`, `var(--accent-soft)`), never a hard-coded colour, so the agent's colour comes through.
- Text on an agent-coloured fill uses `var(--accent-on)`, never a hard-coded `#fff` (the doctor agent is white in dark mode).
- With no specific agent, the visit's random agent (`html[data-agent]`, Settings → رنگ‌های تم) is the accent, and `--agent-avatar` / `--agent-figure` are its pictures.

## 2. One brand system, a layout of its own per page

Every page shares the system: tokens in `styles/tokens.css`, IRANYekan, the radius scale, the button pair (`btn-white` main + `btn-dark` second), RTL with logical properties, the dark/light themes.

**Proportions are fixed.** Never stretch or squash a picture, character, logo or device frame: give its box an `aspect-ratio` that matches the asset (the iPhone frame is 539/1100) and use `object-fit: contain` (or `cover` only for photos and round avatars, where cropping is intended); never `background-size: 100% 100%` or a fixed width and height without a fit. Keep the spacing on the 8-point scale and type on the token scale (`--t-*`), so ratios between sections stay the same on every page.

Each page still gets its own composition. Do not clone home-page sections onto another page; build a section for that page's audience and job. Reuse components, not layouts.

## 3. Everything comes from Payload

Every page is a `pages` document rendered by its blocks; every heading, text, button, image, list and demo script is a field the admin can edit. No copy is hard-coded in a component (only fallbacks and accessibility labels).

- A new section = a block in `src/blocks/` + a component in `components/blocks/` registered in `components/blocks/index.ts` + seed content in `src/seed/`.
- After a schema change: `pnpm generate:types`, then `pnpm seed` (it wipes content; back up `kuru.db` first).

## 4. Inside app UI and demos, agents are avatars only

In any product screen or demo — the app mock, chats, phone screens, the live-run demo, the control-room window, the relay, notifications, timeline badges — an agent appears only as its **round avatar** (`--agent-avatar`, or the bot's `avatar` upload). Full figures and the poses in `/public/poses/<character>/<pose>.webp` (`--agent-pose-*`) are for marketing compositions outside the UI: section illustrations, the everyday cluster, closing bands.
