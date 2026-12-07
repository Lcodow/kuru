# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Persian-speaking individuals (and, on separate pages, teams and organisations) who lose time to repetitive digital chores: bills, email, invoices, tickets, appointments. On the phone site the visitor is usually meeting KURU for the first time, often arriving from a shared link or social post.

## Product Purpose
KURU (کورو) gives each user a team of AI teammates (هم‌تیمی) that enter their tools, finish the work end to end on a computer of their own, and come back only for approval. Success for the mobile site (confirmed): **familiarity and trust**. The visitor understands what the teammates do and believes they are safe to hand work to, then acts (download or sign up).

## Positioning
Not a chatbot that answers; teammates that deliver finished work, each with its own colour and character, with the user's approval required before money moves or messages go out in their name.

## Operating Context
Telegram, mobile app, web and desktop on one account. Each teammate runs a live computer the user can watch and take over.

## Capabilities and Constraints
- Next.js 16 + Payload CMS 3 (SQLite). Phones are routed to `src/app/(frontend)/m/` by `src/proxy.ts`; mobile section components live in `components/mobile/`, styles in `styles/mobile.css`.
- **Desktop must not change** (confirmed): mobile-only blocks (`device: 'mobile'`) and mobile components only.
- All copy comes from Payload blocks plus seed (CLAUDE.md rule 3). New mobile blocks and reseeding are approved; `kuru.db` must be backed up before `pnpm seed`.
- Persian, RTL, IRANYekan; dark/light themes.

## Brand Commitments
CLAUDE.md is binding: an active agent's own colour beats the theme accent (`--bot`); one brand system (tokens.css, IRANYekan, radius scale, btn-white/btn-dark pair, 8pt spacing, `--t-*` type scale); fixed asset proportions; agents appear as round avatars only inside product UI and demos, with full figures and poses only in marketing compositions.

## Evidence on Hand
Character poses `/public/poses/<character>/<pose>.webp`, agent avatars, people photos (`people/*.webp`), app icons, seeded demo scripts. There are no real testimonials, user counts or benchmarks, so none may be invented.

## Product Principles
1. Show the work being done; don't describe it.
2. Approval belongs to the user; trust is earned by visible control.
3. Each teammate is a character with its own colour.
4. Plain, warm Persian; the user's own words.
