import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Lock, Search, X } from 'lucide-react';
import { domains, projects, type Project } from '../data/content';
import ProjectLinks from './ProjectLinks';
import Section from './Section';

export default function Projects() {
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (filter === 'All' || p.domain === filter) &&
        (!q || [p.title, p.tagline, p.summary, ...p.stack].join(' ').toLowerCase().includes(q)),
    );
  }, [filter, query]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  const counts = (d: string) => (d === 'All' ? projects.length : projects.filter((p) => p.domain === d).length);

  return (
    <Section
      id="projects"
      index="02"
      eyebrow="All projects"
      title="Everything I've built."
      intro="Public repositories link to their code. Client and company systems are marked private."
    >
      <div className="reveal mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter by industry">
          {['All', ...domains].map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={filter === d}
              onClick={() => setFilter(d)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                filter === d ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-ink/40 hover:text-ink'
              }`}
            >
              {d} <span className="ml-1 font-mono text-[11px] opacity-60">{counts(d)}</span>
            </button>
          ))}
        </div>
        <label className="relative block sm:max-w-xs xl:w-72">
          <span className="sr-only">Search projects</span>
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. Django, Flutter"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-accent"
          />
        </label>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <button
              onClick={() => setSelected(p)}
              className="card group flex h-full w-full flex-col p-6 text-left transition hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_20px_50px_-30px_rgb(0_0_0/.45)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow !text-[10px]">{p.domain}</span>
                {p.isPrivate ? (
                  <Lock size={14} className="text-muted" aria-label="Private" />
                ) : (
                  <ArrowUpRight size={16} className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-medium tracking-tight">{p.title}</h3>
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
        ))}
      </ul>
      {list.length === 0 && (
        <p className="card p-10 text-center text-muted">
          No project matches "{query}".{' '}
          <button
            className="link-underline text-ink"
            onClick={() => {
              setQuery('');
              setFilter('All');
            }}
          >
            Clear the filters
          </button>
        </p>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && setSelected(null)}
        className="m-auto max-h-[90dvh] w-[min(46rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        aria-labelledby="project-dialog-title"
      >
        {selected && (
          <div className="p-7 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">
                  {selected.domain} · {selected.year}
                </p>
                <h3 id="project-dialog-title" className="mt-3 text-3xl font-medium tracking-tight">
                  {selected.title}
                </h3>
                <p className="mt-1 text-muted">{selected.tagline}</p>
              </div>
              <button onClick={() => setSelected(null)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition hover:bg-ink/5" aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <p className="mt-6 leading-relaxed">{selected.summary}</p>
            <h4 className="eyebrow mt-8">Highlights</h4>
            <ul className="mt-3 grid gap-2.5">
              {selected.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <h4 className="eyebrow mt-8">Stack</h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {selected.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-9 border-t border-line pt-6">
              <ProjectLinks p={selected} size="md" />
            </div>
          </div>
        )}
      </dialog>
    </Section>
  );
}
