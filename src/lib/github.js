import { site } from "@/lib/site";

const API = "https://api.github.com";

/**
 * Public GitHub profile + latest repos. Cached for an hour (ISR).
 * Returns null on any failure (rate limit, network) so the UI can fall back.
 */
export async function getGithubData() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const opts = { headers, next: { revalidate: 3600 } };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${API}/users/${site.githubUser}`, opts),
      fetch(`${API}/users/${site.githubUser}/repos?sort=pushed&per_page=12&type=owner`, opts),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;
    const user = await userRes.json();
    const repos = await reposRes.json();
    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      profileUrl: user.html_url,
      repos: repos
        .filter((r) => !r.fork)
        .slice(0, 4)
        .map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          url: r.html_url,
          language: r.language,
          stars: r.stargazers_count,
          pushedAt: r.pushed_at,
        })),
    };
  } catch {
    return null;
  }
}
