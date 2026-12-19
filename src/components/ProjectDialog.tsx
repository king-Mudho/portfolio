import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Link2, X } from 'lucide-react';
import { projects } from '../data/content';
import ProjectLinks from './ProjectLinks';
import ProjectVisual from './ProjectVisual';

interface Props {
  slug: string | null;
  onClose: () => void;
  onOpen: (slug: string) => void;
}

export default function ProjectDialog({ slug, onClose, onOpen }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const index = projects.findIndex((p) => p.slug === slug);
  const p = index >= 0 ? projects[index] : null;
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    scrollRef.current?.scrollTo({ top: 0 });
  }, [p]);

  useEffect(() => {
    if (!p) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onOpen(next.slug);
      if (e.key === 'ArrowLeft') onOpen(prev.slug);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p, next, prev, onOpen]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[92dvh] w-[min(52rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm open:animate-rise"
      aria-labelledby="project-dialog-title"
    >
      {p && (
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
            <span className="font-mono text-xs text-muted">
              {String(index + 1).padStart(2, '0')} / {projects.length}
            </span>
            <div className="flex items-center gap-1.5">
              <IconBtn label="Copy link to this project" onClick={copyLink}>
                {copied ? <Check size={15} className="text-accent" /> : <Link2 size={15} />}
              </IconBtn>
              <IconBtn label={`Previous: ${prev.title}`} onClick={() => onOpen(prev.slug)}>
                <ArrowLeft size={15} />
              </IconBtn>
              <IconBtn label={`Next: ${next.title}`} onClick={() => onOpen(next.slug)}>
                <ArrowRight size={15} />
              </IconBtn>
              <IconBtn label="Close" onClick={onClose}>
                <X size={15} />
              </IconBtn>
            </div>
          </div>

          <div ref={scrollRef} className="overflow-y-auto">
            <div className="h-52 border-b border-line sm:h-60">
              <ProjectVisual p={p} />
            </div>
            <div className="p-6 sm:p-9">
              <p className="eyebrow">
                {p.domain} · {p.year}
                {p.isPrivate && ' · Private'}
              </p>
              <h3 id="project-dialog-title" className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
                {p.title}
              </h3>
              <p className="mt-2 text-lg text-muted">{p.tagline}</p>

              <div className="mt-8 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="leading-relaxed">{p.summary}</p>
                  <h4 className="eyebrow mt-8">Highlights</h4>
                  <ul className="mt-3 grid gap-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <aside className="space-y-6">
                  {p.metric && (
                    <div className="rounded-xl border border-line p-5">
                      <p className="font-serif text-5xl italic leading-none text-accent">{p.metric.value}</p>
                      <p className="eyebrow mt-2 !text-[10px]">{p.metric.label}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="eyebrow">Stack</h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-9">
            <ProjectLinks p={p} size="md" />
            <button onClick={() => onOpen(next.slug)} className="group hidden items-center gap-2 text-sm text-muted transition hover:text-ink sm:inline-flex">
              Next: <span className="text-ink">{next.title}</span>
              <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} title={label} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:bg-ink/5 hover:text-ink">
      {children}
    </button>
  );
}
