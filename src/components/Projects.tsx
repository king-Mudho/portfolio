import { useMemo, useState } from 'react';
import { ArrowUpRight, Lock, Search, X } from 'lucide-react';
import { domains, projects } from '../data/content';
import { domainIcon } from '../data/icons';
import Section from './Section';

export default function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === 'All' || p.domain === filter) &&
        (!q || [p.title, p.tagline, p.summary, p.domain, ...p.stack].join(' ').toLowerCase().includes(q)),
    );
  }, [filter, query]);

  const counts = (d: string) => (d === 'All' ? projects.length : projects.filter((p) => p.domain === d).length);
  const reset = () => {
    setQuery('');
    setFilter('All');
  };

  return (
    <Section
      id="projects"
      index="02"
      eyebrow="All projects"
      title="Everything I've built."
      intro="Filter by industry or search by technology. Public repositories link to their code; client and company systems are marked private."
    >
      <div className="reveal sticky top-16 z-20 -mx-5 mb-8 flex flex-col gap-3 border-b border-line bg-bg/85 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by industry">
          {['All', ...domains].map((d) => (
            <button
              key={d}
              aria-pressed={filter === d}
              onClick={() => setFilter(d)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition ${
                filter === d ? 'bg-ink text-bg' : 'text-muted hover:bg-ink/[.06] hover:text-ink'
              }`}
            >
              {d} <span className="ml-0.5 font-mono text-[11px] opacity-60">{counts(d)}</span>
            </button>
          ))}
        </div>
        <label className="relative block sm:max-w-xs xl:w-72">
          <span className="sr-only">Search projects</span>
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: Django, Flutter, AI…"
            className="w-full rounded-full border border-line bg-surface py-2 pl-10 pr-9 text-sm outline-none transition placeholder:text-muted focus:border-accent [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-ink/10 hover:text-ink">
              <X size={13} />
            </button>
          )}
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} projects shown
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const Icon = domainIcon[p.domain];
          return (
            <li key={p.slug} className="animate-rise">
              <button
                onClick={() => onOpen(p.slug)}
                className="card group flex h-full w-full flex-col p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_20px_50px_-30px_rgb(0_0_0/.45)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink/[.05] text-muted transition group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon size={18} />
                  </span>
                  <span className="flex items-center gap-1.5">
                    {p.live && <span className="chip !border-accent/40 !py-0.5 !text-accent">Live</span>}
                    {p.featured && <span className="chip !py-0.5">Featured</span>}
                    {p.isPrivate && (
                      <span className="chip !py-0.5">
                        <Lock size={10} className="mr-1" /> Private
                      </span>
                    )}
                  </span>
                </div>
                <h3 className="mt-5 flex items-start justify-between gap-2 text-xl font-medium tracking-tight">
                  {p.title}
                  <ArrowUpRight size={16} className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.tagline}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-md bg-ink/[.05] px-2 py-1 font-mono text-[11px] text-muted">
                      {s}
                    </span>
                  ))}
                  {p.stack.length > 4 && <span className="px-1 py-1 font-mono text-[11px] text-muted">+{p.stack.length - 4}</span>}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {list.length === 0 && (
        <div className="card p-10 text-center">
          <p className="text-muted">Nothing matches "{query}" in {filter === 'All' ? 'any industry' : filter}.</p>
          <button onClick={reset} className="btn-ghost mt-5">
            Clear filters
          </button>
        </div>
      )}
    </Section>
  );
}
