import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GitBranch, History, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

export function ActivitySection() {
  const prefersReducedMotion = useReducedMotion();
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiUnavailable, setApiUnavailable] = useState(false);
  const [statsImgError, setStatsImgError] = useState(false);
  const [langsImgError, setLangsImgError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate-limited or unreachable');
        }

        const userData = (await userRes.json()) as GitHubUser;
        const repoData = (await reposRes.json()) as GitHubRepo[];

        setUser(userData);
        setRepos(repoData.filter((r) => !r.fork).slice(0, 4));
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setApiUnavailable(true);
        }
      } finally {
        setLoading(false);
      }
    }

    loadGitHub();
    return () => controller.abort();
  }, []);

  return (
    <section id="activity" className="relative z-10 border-b border-[#1c2b3e] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          title="Commit trail & GitHub activity"
          subtitle="Live Repository Telemetry"
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#bdc9db] sm:text-base">
            The repositories tell the story: ideas, iterations, and lessons along the way. Live
            metrics below are loaded directly from GitHub and external card services.
          </p>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={PROFILE.githubReposUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2a3f57] bg-[#0d1626] px-4 py-2 font-mono text-xs font-medium text-[#c3f85c] transition-colors hover:border-[#c3f85c]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Browse repositories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2a3f57] bg-[#0d1626] px-4 py-2 font-mono text-xs font-medium text-[#5ce1e6] transition-colors hover:border-[#5ce1e6]"
            >
              <History className="h-3.5 w-3.5" />
              Contribution history
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* External Live GitHub Stats + Top Languages Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl border border-[#243549] bg-[#080d17] p-4"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#8191ab]">
              <span>GITHUB STATISTICS</span>
              <span className="text-[#5ce1e6]">LIVE SERVICE</span>
            </div>
            {!statsImgError ? (
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${PROFILE.handle}&show_icons=true&hide_border=true&bg_color=080d17&title_color=c3f85c&icon_color=5ce1e6&text_color=bdc9db`}
                alt="Anish Sinha live GitHub statistics"
                loading="lazy"
                onError={() => setStatsImgError(true)}
                className="mx-auto h-auto w-full max-w-[495px] rounded-lg"
              />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-[#1a283a] bg-[#0b1322] p-6 text-center">
                <p className="font-mono text-xs text-[#bdc9db]">
                  External stats card service is currently unavailable.
                </p>
                {user && (
                  <p className="mt-2 font-mono text-xs text-[#c3f85c]">
                    Public repositories: {user.public_repos} · Followers: {user.followers}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl border border-[#243549] bg-[#080d17] p-4"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#8191ab]">
              <span>TOP LANGUAGES</span>
              <span className="text-[#c3f85c]">LIVE SERVICE</span>
            </div>
            {!langsImgError ? (
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${PROFILE.handle}&layout=compact&hide_border=true&bg_color=080d17&title_color=c3f85c&text_color=bdc9db`}
                alt="Anish Sinha most used repository languages"
                loading="lazy"
                onError={() => setLangsImgError(true)}
                className="mx-auto h-auto w-full max-w-[495px] rounded-lg"
              />
            ) : (
              <div className="flex flex-1 items-center justify-center rounded-lg border border-[#1a283a] bg-[#0b1322] p-6 text-center font-mono text-xs text-[#bdc9db]">
                Language breakdown service is currently unavailable. Visit GitHub directly to inspect
                repositories.
              </div>
            )}
          </motion.div>
        </div>

        {/* Live GitHub API Repository Feed */}
        <div className="mt-6 rounded-xl border border-[#223347] bg-[#0a1220] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#192738] pb-3 font-mono text-xs">
            <span className="text-[#f0f4fc]">RECENT PUBLIC REPOSITORIES</span>
            {user ? (
              <span className="text-[#5ce1e6]">
                @{PROFILE.handle} · {user.public_repos} public repos
              </span>
            ) : (
              <span className="text-[#8191ab]">api.github.com/users/{PROFILE.handle}</span>
            )}
          </div>

          {loading ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="h-24 animate-pulse rounded-lg border border-[#1c2b3e] bg-[#080e19]"
                />
              ))}
            </div>
          ) : apiUnavailable || repos.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[#1d2d41] bg-[#080e19] p-4 sm:flex-row sm:items-center">
              <p className="font-mono text-xs text-[#9fb1cb]">
                Live GitHub API feed unavailable right now (network offline or rate-limited). All
                source links remain directly accessible on GitHub.
              </p>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#c3f85c] hover:underline"
              >
                Open GitHub Repositories
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-[#1d2d41] bg-[#080e19] p-4 transition-colors hover:border-[#5ce1e6]/55 hover:bg-[#0d1626]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm font-semibold text-[#f0f4fc] group-hover:text-[#5ce1e6]">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8191ab] group-hover:text-[#5ce1e6]" />
                    </div>
                    {repo.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9fb1cb]">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#8191ab]">
                    <span>{repo.language ?? 'Repository'}</span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-[#c3f85c]" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
