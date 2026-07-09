export interface RepoMeta {
  description: string | null;
  stars: number | null;
  avatarUrl: string | null;
  updatedAt: string | null;
}

/** Parses `owner`/`repo` out of a `https://github.com/{owner}/{repo}` URL. */
export function parseRepoUrl(repoUrl: string): { owner: string; repo: string } {
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  if (!match) {
    throw new Error(`Could not parse owner/repo from repoUrl: ${repoUrl}`);
  }
  const [, owner, repo] = match;
  return { owner, repo: repo.replace(/\.git$/, "") };
}

export async function fetchRepoMeta(owner: string, repo: string): Promise<RepoMeta> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GitHub API request failed for ${owner}/${repo}: ${res.status}`);
  }

  const data = await res.json();

  return {
    description: data.description ?? null,
    stars: typeof data.stargazers_count === "number" ? data.stargazers_count : null,
    avatarUrl: data.owner?.avatar_url ?? null,
    updatedAt: data.pushed_at ?? null,
  };
}
