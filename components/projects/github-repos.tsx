import type { GitHubRepoSummary } from "@/lib/github";

interface GitHubReposProps {
  repos: ReadonlyArray<GitHubRepoSummary>;
  source: "github" | "fallback";
}

function formatUpdatedDate(isoDate: string): string | null {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function GitHubRepos({ repos, source }: GitHubReposProps) {
  if (repos.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="from-github-heading"
      className="flex flex-col gap-6 border-t border-reed pt-14"
    >
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs text-mist">Open source</span>
        <h2
          id="from-github-heading"
          className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.025em] text-sand"
        >
          From GitHub
        </h2>
        <p className="font-sans text-[0.9375rem] text-mist">
          {source === "github"
            ? "Five most recently updated public repositories."
            : "Selected public repositories."}
        </p>
      </div>

      <ul className="m-0 list-none overflow-hidden rounded-card border border-reed bg-pool p-0">
        {repos.map((repo) => {
          const updatedLabel = repo.updatedAt
            ? formatUpdatedDate(repo.updatedAt)
            : null;

          return (
            <li
              key={repo.id}
              className="grid grid-cols-1 gap-1 border-b border-reed px-5 py-4 last:border-b-0 sm:grid-cols-[1fr_auto_auto] sm:items-baseline sm:gap-6"
            >
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer noopener"
                className="w-fit rounded-control font-mono text-[0.9375rem] font-medium text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
              >
                {repo.name}
              </a>

              <span className="font-sans text-[0.875rem] text-mist">
                {repo.language ?? ""}
              </span>

              <span className="font-mono text-xs text-mist">{updatedLabel ?? ""}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
