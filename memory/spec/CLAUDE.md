# HookHub — MVP Spec

## 1. Overview

**HookHub** is a website for discovering cool open-source **Claude Code hooks**. Claude Code hooks are user-defined shell commands or scripts that fire automatically on lifecycle events (`PreToolUse`, `PostToolUse`, `Stop`, `Notification`, etc.) defined in Claude Code's JSON settings files. They're used for things like auto-formatting edited files, sending desktop notifications, enforcing security rules, and logging tool activity.

Hooks are published across community GitHub repositories. HookHub curates a hand-picked list of these repos and presents them in a clean, browsable **grid** on the main page.

**MVP scope is display-only:** render a responsive grid of curated hooks, each showing name, category, description, live GitHub stats, and a link to its repo. That's it — no submission form, no accounts, no search/filter, no admin panel.

## 2. Data Model — `lib/types.ts`

```ts
export type HookCategory =
  | "Formatting"
  | "Git Automation"
  | "Notifications"
  | "Security & Validation"
  | "Testing"
  | "Logging & Observability";

/** Hand-curated entry — the source of truth for what appears on HookHub. */
export interface HookSeed {
  slug: string;         // stable unique id, e.g. "claude-code-hooks-mastery"
  name: string;         // display name
  category: HookCategory;
  description: string;  // curator's blurb; fallback when GitHub fetch fails
  repoUrl: string;      // e.g. "https://github.com/disler/claude-code-hooks-mastery"
}

/** A seed enriched with live metadata fetched from the GitHub API. */
export interface Hook extends HookSeed {
  owner: string;
  repo: string;
  stars: number | null;            // null = fetch failed / unavailable
  avatarUrl: string | null;
  updatedAt: string | null;        // repo pushed_at, ISO string
  liveDescription: string | null;  // GitHub's own description (may be null/thin)
}
```

The curated `description` is kept separate from GitHub's `liveDescription` so the card can prefer the live text but always fall back to the curator's blurb (which protects against missing or unhelpful GitHub descriptions).

## 3. Seed / Curation List — `data/hooks.ts`

The curated list lives in a plain **typed TypeScript array** (not JSON), so it type-checks against `HookSeed[]` for free with no build step. GitHub has no notion of "this repo is a hook" or "this is its category," so this list is the human-curated source of truth; the GitHub API only enriches it.

```ts
import type { HookSeed } from "@/lib/types";

export const hookSeeds: HookSeed[] = [
  {
    slug: "claude-code-hooks-mastery",
    name: "Claude Code Hooks Mastery",
    category: "Logging & Observability",
    description:
      "Reference collection demonstrating every hook lifecycle event with logging examples.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },
  // ... ~6–12 curated entries to start
];
```

`data/` signals "content a non-engineer could edit"; `lib/` holds logic.

## 4. GitHub API Fetching Strategy

### `lib/github.ts`
- Exposes a helper to parse `owner`/`repo` from a `repoUrl` (simple regex against `github.com/{owner}/{repo}`).
- Exposes `fetchRepoMeta(owner, repo)` which calls:
  ```
  GET https://api.github.com/repos/{owner}/{repo}
  ```
  and reads `description`, `stargazers_count`, `owner.avatar_url`, `pushed_at` from the response.
- Request details:
  - Header `Accept: application/vnd.github+json`.
  - `next: { revalidate: 3600 }` → Next.js ISR caches the response for 1 hour (this is public data; one fetch per repo per revalidate window, **not** per page view).
  - If `process.env.GITHUB_TOKEN` is set, add `Authorization: Bearer ${token}`. Purely additive — no branching logic.

### Rate limits
- Unauthenticated GitHub API allows **60 requests/hour**, which is plenty for a handful of seeds refreshed hourly via ISR.
- Setting `GITHUB_TOKEN` in `.env.local` raises this to 5,000/hr and is recommended for local dev convenience (the dev server doesn't cache as reliably across restarts). It is **optional** and never required to run the app.

### `lib/hooks.ts`
- Exposes `getHooks(): Promise<Hook[]>`.
- Maps `hookSeeds` through `fetchRepoMeta` using `Promise.allSettled`, so one repo's failure doesn't break the whole page — a rejected fetch just yields a `Hook` with `null` live fields.
- Called **directly from the Server Component** (`app/page.tsx`). No client ever touches raw GitHub data, so no internal `/api` route is needed.

## 5. Page / Component Structure

```
app/page.tsx              Server Component — awaits getHooks(), renders <HookGrid hooks={hooks} />
components/HookGrid.tsx    Grid layout wrapper — maps hooks to <HookCard>
components/HookCard.tsx    Single card presentation
lib/types.ts              Shared types
lib/github.ts             GitHub API client + repoUrl parser
lib/hooks.ts              getHooks() — merges seeds with live metadata
data/hooks.ts             Curated HookSeed[] list
```

Everything is a **React Server Component** — no `"use client"`, no client state library. All data resolves at request/build time via ISR before HTML is sent.

## 6. Grid UI

Plain Tailwind CSS v4 utilities, consistent with the existing dark-mode CSS variables in `app/globals.css`.

- **Page**: `<h1>HookHub</h1>` + one-line tagline above the grid.
- **Grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto p-6`.
- **Card**: `rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow`.
  - **Header row**: owner avatar (`next/image`, 32px, `rounded-full`) + repo name (`font-semibold`) + star count with an inline star SVG.
  - **Category badge**: pill — `text-xs px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800`.
  - **Description**: `text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3` (prefers `liveDescription`, falls back to curated `description`).
  - **Footer**: repo link `<a href={repoUrl} target="_blank" rel="noopener noreferrer">` with an inline GitHub-mark SVG, `text-sm font-medium`.

## 7. Error / Empty States

- **Per-card fetch failure**: render the card using seed data only (curated `description`, no stars/avatar/updated date), with a small muted badge such as "stats unavailable." Never silently drop a card — the curated entry is still valid content.
- **Total network failure**: naturally handled by the same per-card fallback, since each fetch fails independently via `Promise.allSettled`. No special global state needed.
- **Empty seed list**: a simple centered message — "No hooks yet."
- **No loading skeletons**: this is a Server Component with ISR; the grid is fully rendered before HTML ships. (An `app/loading.tsx` is a possible future nicety, not required.)

## 8. Starter Categories

- Formatting
- Git Automation
- Notifications
- Security & Validation
- Testing
- Logging & Observability

Six categories comfortably cover the community hook collections without over-fragmenting an MVP-sized seed list.

## 9. Out of Scope / Future

- Hook submission form (user-contributed entries)
- Search and category filtering
- Individual hook detail pages
- Authentication / user accounts
- Admin curation UI
- Resolving individual hooks *within* monorepo collections (MVP treats each seed as a single repo link)
- Loading skeletons / `app/loading.tsx`
