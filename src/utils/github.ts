export async function getRepoStars(owner: string, repo: string): Promise<number | null> {
  const url = `https://api.github.com/repos/${owner}/${repo}`;
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "akarsh-portfolio",
      },
      next: {
        // Cache GitHub API response for 1 hour
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      console.warn(`GitHub API returned status ${response.status} for ${owner}/${repo}`);
      return null;
    }

    const data = await response.json();
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch (error) {
    console.error(`Failed to fetch stars for ${owner}/${repo}:`, error);
    return null;
  }
}
