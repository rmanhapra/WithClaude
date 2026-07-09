import { hookSeeds } from "@/data/hooks";
import { fetchRepoMeta, parseRepoUrl } from "@/lib/github";
import type { Hook } from "@/lib/types";

export async function getHooks(): Promise<Hook[]> {
  const parsed = hookSeeds.map((seed) => ({ seed, ...parseRepoUrl(seed.repoUrl) }));

  const results = await Promise.allSettled(
    parsed.map(({ owner, repo }) => fetchRepoMeta(owner, repo))
  );

  return results.map((result, i) => {
    const { seed, owner, repo } = parsed[i];
    const meta =
      result.status === "fulfilled"
        ? result.value
        : { stars: null, avatarUrl: null, updatedAt: null, description: null };

    const hook: Hook = {
      ...seed,
      owner,
      repo,
      stars: meta.stars,
      avatarUrl: meta.avatarUrl,
      updatedAt: meta.updatedAt,
      liveDescription: meta.description,
    };
    return hook;
  });
}
