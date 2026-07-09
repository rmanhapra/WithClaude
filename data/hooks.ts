import type { HookSeed } from "@/lib/types";

export const hookSeeds: HookSeed[] = [
  {
    slug: "claude-format-hook",
    name: "Claude Format Hook",
    category: "Formatting",
    description:
      "Auto-formats files after every edit — routes JS/TS through Biome or Prettier, Python through Ruff, plus Go and Markdown support.",
    repoUrl: "https://github.com/ryanlewis/claude-format-hook",
  },
  {
    slug: "claude-auto-commit",
    name: "Claude Auto-Commit",
    category: "Git Automation",
    description:
      "Generates contextual, multi-language git commit messages automatically by analyzing staged changes.",
    repoUrl: "https://github.com/0xkaz/claude-auto-commit",
  },
  {
    slug: "claude-code-sound-notifications",
    name: "Claude Code Sound Notifications",
    category: "Notifications",
    description:
      "Cross-platform audio alert hooks that ping you when Claude needs input or finishes a task — no external dependencies.",
    repoUrl: "https://github.com/pascalporedda/awesome-claude-code",
  },
  {
    slug: "claude-hooks-decider",
    name: "Claude Hooks",
    category: "Security & Validation",
    description:
      "Python-based validation hooks that enforce clean code practices and block risky edits before they land.",
    repoUrl: "https://github.com/decider/claude-hooks",
  },
  {
    slug: "claude-code-hooks-library",
    name: "Claude Code Hooks Library",
    category: "Testing",
    description:
      "60+ plug-and-play hooks spanning quality gates and test automation, installable in seconds.",
    repoUrl: "https://github.com/CodyLunders/claude-code-hooks-library",
  },
  {
    slug: "claude-code-hooks-mastery",
    name: "Claude Code Hooks Mastery",
    category: "Logging & Observability",
    description:
      "Reference collection demonstrating every hook lifecycle event with logging examples.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },
];
