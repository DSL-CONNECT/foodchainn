# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server
npm run build      # production build (targets Cloudflare Workers)
npm run build:dev  # build in development mode
npm run preview    # preview production build locally
npm run lint       # run ESLint
npm run format     # run Prettier (writes files)
```

Bun is also supported — `bun run dev`, `bun run build`, etc. A `bun.lockb` is committed alongside `package-lock.json`.

There is no test suite in this project.

## Architecture

### Framework & Routing
This is a **TanStack Start** app (SSR-capable React framework built on Vite). Routing is file-based under `src/routes/`. The route tree (`src/routeTree.gen.ts`) is **auto-generated** — never edit it manually; it updates when the dev server restarts or on build.

The router is instantiated in `src/router.tsx`. The root layout (`src/routes/__root.tsx`) wraps the entire app in `AuthProvider` → `CartProvider` → `<Outlet>`.

### Vite Config
`vite.config.ts` delegates entirely to `@lovable.dev/vite-tanstack-config`. **Do not manually add** TanStack Start, React, Tailwind, tsconfig paths, or Cloudflare plugins — they are already included by that config and duplicating them will break the build.

### Styling
Tailwind CSS v4 with custom CSS variables defined in `src/styles.css`. Key design tokens: `--gold`, `--gradient-gold`, `--gradient-terracotta`, `--shadow-gold`. UI primitives are all shadcn/ui components in `src/components/ui/`.

### State Management
- **Cart** — in-memory React Context (`src/lib/cart.tsx`). Cart lines are keyed by `${itemId}__${variantLabel}`. No persistence — cart resets on page reload.
- **Auth** — React Context (`src/lib/auth.tsx`) wrapping Supabase auth. Exposes `user`, `session`, `profile`, `loading`, `refreshProfile`, and `signOut`.

### Menu Data
The menu is **static TypeScript** in `src/lib/menu.ts` — not fetched from the database. To add or change menu items, edit that file. `MENU`, `CATEGORIES`, and `formatKwacha` are the main exports.

### Supabase
- Client: `src/integrations/supabase/client.ts` — lazy singleton, reads `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` on the client and `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` on the server.
- Server middleware: `src/integrations/supabase/auth-middleware.ts` — `requireSupabaseAuth` validates a Bearer token and injects `supabase`, `userId`, and `claims` into the TanStack Start function context.
- Types: `src/integrations/supabase/types.ts` — auto-generated, do not hand-edit.

**Database tables:**
| Table | Purpose |
|-------|---------|
| `orders` | One row per order. `items` is a JSON array of `{name, variant, qty, price}`. `user_id` is nullable (guest checkout is allowed). `eta_minutes` has a server default. |
| `profiles` | One row per authenticated user (`id` = Supabase auth UUID). Stores `full_name`, `phone`, `address`. |

### Deployment
Targets **Cloudflare Workers** (see `wrangler.jsonc`). The Cloudflare plugin is injected automatically by `@lovable.dev/vite-tanstack-config` on production builds.

### Path Alias
`@/` resolves to `src/` throughout the codebase.
