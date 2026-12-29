import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, FolderGit2, Github, RefreshCw } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

const CACHE_KEY = 'lp_github_repos_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;
const EXCLUDED_REPOS = new Set(['wedding-invitation', 'lokeshpandey-18']);

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#EAB308',
  TypeScript: '#3B82F6',
  Python: '#2563EB',
  Kotlin: '#7C3AED',
  HTML: '#EA580C',
  CSS: '#6366F1',
  C: '#475569',
  'C++': '#0284C7',
};

function formatRelativeDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadRepos() {
      setLoading(true);
      setError(null);

      // Check cache first unless user triggered refresh
      if (refreshTick === 0) {
        try {
          const raw = localStorage.getItem(CACHE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as { timestamp: number; data: GitHubRepo[] };
            if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.data)) {
              if (!cancelled) {
                setRepos(parsed.data);
                setLoading(false);
              }
              return;
            }
          }
        } catch {
          // Ignore invalid cache
        }
      }

      try {
        const res = await fetch(
          'https://api.github.com/users/lokeshpandey-18/repos?per_page=100&sort=updated',
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (res.status === 403 || res.status === 429) {
          throw new Error('GitHub API rate limit reached. You can still browse my profile directly.');
        }
        if (!res.ok) {
          throw new Error('Unable to load public repositories right now.');
        }
        const data = (await res.json()) as GitHubRepo[];
        const filtered = data.filter(
          (repo) => !repo.fork && !EXCLUDED_REPOS.has(repo.name.toLowerCase())
        );

        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data: filtered })
          );
        } catch {
          // Ignore storage quota issues
        }

        if (!cancelled) {
          setRepos(filtered);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Network error while fetching GitHub repositories.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadRepos();
    return () => {
      cancelled = true;
    };
  }, [refreshTick]);

  return (
    <section className="relative border-t border-border bg-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6 shadow-soft sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-canvas">
              <Github className="h-7 w-7" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Live GitHub Integration
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                @lokeshpandey-18
              </h3>
              <p className="mt-0.5 text-sm text-muted">
                Public repositories fetched directly from GitHub's official REST API.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setRefreshTick((t) => t + 1)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink/30 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-accent"
            >
              View GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 animate-pulse rounded-2xl border border-border bg-surface p-5"
              >
                <div className="h-4 w-1/2 rounded bg-canvas" />
                <div className="mt-3 h-3 w-full rounded bg-canvas" />
                <div className="mt-2 h-3 w-2/3 rounded bg-canvas" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-medium text-ink">{error}</p>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                Open github.com/lokeshpandey-18
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {/* Public Repositories Grid */}
        {!loading && !error && repos.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="h-4 w-4 text-accent" />
                      <h4 className="font-display text-sm font-bold text-ink group-hover:text-accent">
                        {repo.name}
                      </h4>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    {repo.description || 'Public repository on GitHub — open to inspect code and documentation.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3 text-[11px] text-subtle">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-ink">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANG_COLORS[repo.language] || '#4169E1' }}
                      />
                      {repo.language}
                    </span>
                  ) : (
                    <span className="font-mono">Repository</span>
                  )}
                  <span className="font-mono text-[10px]">
                    Updated {formatRelativeDate(repo.updated_at)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
