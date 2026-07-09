export type HookCategory =
  | "Formatting"
  | "Git Automation"
  | "Notifications"
  | "Security & Validation"
  | "Testing"
  | "Logging & Observability";

/** Hand-curated entry — the source of truth for what appears on HookHub. */
export interface HookSeed {
  slug: string; // stable unique id, e.g. "claude-code-hooks-mastery"
  name: string; // display name
  category: HookCategory;
  description: string; // curator's blurb; fallback when GitHub fetch fails
  repoUrl: string; // e.g. "https://github.com/disler/claude-code-hooks-mastery"
}

/** A seed enriched with live metadata fetched from the GitHub API. */
export interface Hook extends HookSeed {
  owner: string;
  repo: string;
  stars: number | null; // null = fetch failed / unavailable
  avatarUrl: string | null;
  updatedAt: string | null; // repo pushed_at, ISO string
  liveDescription: string | null; // GitHub's own description (may be null/thin)
}
