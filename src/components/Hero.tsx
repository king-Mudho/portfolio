import { ArrowDownRight, ArrowUpRight, Github, MapPin } from 'lucide-react';
import { profile, projects } from '../data/content';
import { timeAgo, useGitHubRepos } from '../hooks';

const langColor: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Dart: '#00B4AB',
  'Jupyter Notebook': '#DA5B0B',
};

export default function Hero() {
  const { repos, error } = useGitHubRepos(profile.githubUser);

  const stats = [
    { value: `${projects.length}`, label: 'products built' },
    { value: '96.9%', label: 'top ML model accuracy' },
    { value: repos ? `${repos.length}` : '17', label: 'public repositories' },
    { value: '5', label: 'industries served' },
  ];

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="container-site relative grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <div className="animate-rise flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs">
              <span className="h-2 w-2 animate-pulseDot rounded-full bg-accent" />
              Open to roles and freelance projects
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin size={13} /> {profile.location}
            </span>
          </div>

          <h1 className="animate-rise mt-8 text-[2.6rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]" style={{ animationDelay: '80ms' }}>
            I build software that runs{' '}
            <span className="font-serif font-normal italic text-accent">schools, farms, finance</span> and research.
          </h1>

          <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: '160ms' }}>
            I'm <span className="text-ink">{profile.name}</span>, a full-stack engineer and founder of{' '}
            <span className="text-ink">{profile.company}</span>. I take products from spec to production with React, Next.js,
            Django, Flutter and machine learning.
          </p>

          <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <a href="#work" className="btn-primary">
              See my work <ArrowDownRight size={16} />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>

        {/* Live GitHub activity */}
        <aside className="animate-rise card overflow-hidden shadow-[0_30px_80px_-40px_rgb(0_0_0/.5)]" style={{ animationDelay: '320ms' }} aria-label="Recent GitHub activity">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="eyebrow !text-[10px]">Recently shipped · live from GitHub</span>
            <span className="flex gap-1.5" aria-hidden>
              <i className="h-2.5 w-2.5 rounded-full bg-line" />
              <i className="h-2.5 w-2.5 rounded-full bg-line" />
              <i className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
          </div>
          <ul className="divide-y divide-line">
            {(repos ?? Array.from({ length: 5 }, () => null)).slice(0, 5).map((r, i) =>
              r ? (
                <li key={r.name}>
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-ink/[.03]">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: langColor[r.language ?? ''] ?? 'rgb(var(--muted))' }} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-mono text-[13px]">{r.name}</span>
                      <span className="block text-xs text-muted">
                        {r.language ?? 'Code'} · pushed {timeAgo(r.pushed_at)}
                      </span>
                    </span>
                    <ArrowUpRight size={15} className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ) : (
                <li key={i} className="px-5 py-3.5">
                  <div className="h-3 w-2/3 animate-pulse rounded bg-line" />
                  <div className="mt-2 h-2.5 w-1/3 animate-pulse rounded bg-line/70" />
                </li>
              ),
            )}
          </ul>
          {error && <p className="px-5 pb-4 text-xs text-muted">Couldn't reach GitHub right now. Showing the projects below instead.</p>}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-t border-line px-5 py-3 text-xs text-muted transition hover:text-ink">
            <span>See all repositories on GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </aside>
      </div>

      <dl className="container-site relative mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg px-6 py-6">
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-1 text-3xl font-medium tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
