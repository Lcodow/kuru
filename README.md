# KURU web

The KURU (کورو) marketing site: Next.js 16 + Payload CMS 3 (MongoDB), in Persian and right-to-left.

Every page is a Payload `pages` document built from blocks, so all copy, images and demo scripts are edited in the admin. The design rules are in [CLAUDE.md](CLAUDE.md).

## Run it locally

```bash
docker run -d --name kuru-mongo -p 127.0.0.1:27017:27017 -v kuru-mongo-data:/data/db mongo:8
cp .env.example .env        # set DATABASE_URL (MongoDB), PAYLOAD_SECRET, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
pnpm install
pnpm seed                   # fills MongoDB with the site content and creates the admin user
pnpm dev                    # http://localhost:3000
```

The admin panel is at **http://localhost:3000/admin**. Sign in with the `SEED_ADMIN_*` account from `.env`.

> `pnpm seed` **wipes** every page and collection before refilling them. Back up the database first (`mongodump`) if you edited content in the admin.

## What the admin controls

| Section | What it controls |
| --- | --- |
| صفحه‌ها (Pages) | Every page and its sections; SEO text; the **به‌زودی** (coming soon) switch |
| هم‌تیمی‌ها, Plans, FAQs, Guides, Integrations, AI providers | The shared content the sections read from |
| Header / Footer / Settings / Labels (globals) | Menu, footer, theme and accent colours, UI strings |
| Media | Every uploaded image |

Saving anything in the admin clears the site cache, so the change appears right away.

### Coming-soon pages

Each page has a **به‌زودی** group. When **نمایش صفحه‌ی به‌زودی** is ticked, visitors see a coming-soon card instead of the page's sections. The sections are kept, so unticking it brings the full page back. `teams` and `enterprise` ship with it turned on.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` / `pnpm start` | Production build and server (the build reads the database) |
| `pnpm seed` | Reset the content from `src/seed/` and `seed-assets/` |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after a schema change |
| `pnpm lint` | ESLint |

## Project layout

```
src/
  app/(frontend)/   site routes, components/blocks (one component per section), styles
  app/(payload)/    the Payload admin and REST/GraphQL API
  blocks/           block schemas (the fields of each section)
  collections/      Payload collections; globals/ for header, footer, settings, labels
  seed/             the content that `pnpm seed` writes
public/             fonts, brand files, device frames, character poses
seed-assets/        images that the seed uploads into Media
```

## Deploy

The MongoDB database and `media/` are not in git: they are the live content. On a server, point `DATABASE_URL` at a persistent MongoDB and keep `media/` on a persistent disk (`/app/media`). Run `pnpm seed` once on a fresh database, or copy existing SQLite content with `pnpm export:sqlite && pnpm migrate:mongo`.

## Controlling the site from an AI agent (MCP)

The site exposes an MCP server at `/api/mcp` (Payload MCP plugin). It reads and edits pages, teammates, plans, FAQs, guides, integrations, AI providers, the header, footer, settings and labels.

1. Sign in to `/admin` → **MCP → API Keys** → create a key and tick what the agent may do (find / create / update / delete per collection).
2. Add it to your agent, e.g. Claude Code: `claude mcp add --transport http kuru https://<your-domain>/api/mcp --header "Authorization: Bearer <API_KEY>"`
