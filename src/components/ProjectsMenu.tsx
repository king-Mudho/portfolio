import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { projects } from '../data/content';
import { domainIcon } from '../data/icons';
import { goToProject } from '../navigate';
import ProjectVisual from './ProjectVisual';

const featured = projects.filter((p) => p.featured);
const base = import.meta.env.BASE_URL;

/** "Projects" nav item: hover (or focus) opens a menu that jumps straight to a project. */
export default function ProjectsMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(featured[0].slug);
  const closeTimer = useRef<number>();
  // Set when Escape returns focus to the link, so that focus doesn't reopen the menu.
  const skipFocusOpen = useRef(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const preview = featured.find((p) => p.slug === hovered) ?? featured[0];

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // A short delay lets the pointer cross the gap between the link and the panel.
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        skipFocusOpen.current = true;
        setOpen(false);
        wrapRef.current?.querySelector<HTMLElement>('a')?.focus();
      }
    };
    const onScroll = () => setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, [open]);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={() => {
        if (skipFocusOpen.current) skipFocusOpen.current = false;
        else show();
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hide()}
    >
      <a
        href="#projects"
        aria-current={active ? 'true' : undefined}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(false)}
        className={`relative inline-flex items-center gap-1 py-2 text-[15px] font-medium transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-white after:transition-transform ${
          active || open ? 'text-white after:scale-x-100' : 'text-white/65 after:scale-x-0 hover:text-white'
        }`}
      >
        Projects
        <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </a>

      <div
        className={`absolute -right-24 top-full w-[44rem] max-w-[calc(100vw-2.5rem)] pt-4 transition duration-200 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-2xl border border-white/10 bg-[#111]/95 shadow-[0_30px_80px_-20px_rgb(0_0_0/.9)] backdrop-blur-xl">
          <ul className="p-2">
            <li className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">Featured projects</li>
            {featured.map((p) => {
              const Icon = domainIcon[p.domain];
              const isHovered = hovered === p.slug;
              return (
                <li key={p.slug}>
                  <a
                    href={`#project-${p.slug}`}
                    tabIndex={open ? 0 : -1}
                    onMouseEnter={() => setHovered(p.slug)}
                    onFocus={() => setHovered(p.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      goToProject(p.slug);
                    }}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${isHovered ? 'bg-white/[.08]' : ''}`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${isHovered ? 'bg-white text-black' : 'bg-white/[.06] text-white/70'}`}
                    >
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{p.title}</span>
                      <span className="block truncate text-xs text-white/50">{p.tagline}</span>
                    </span>
                    <ArrowRight size={15} className={`shrink-0 transition ${isHovered ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`} />
                  </a>
                </li>
              );
            })}
            <li className="mt-1 border-t border-white/10 px-1 pt-1">
              <a
                href="#more-projects"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/[.06] hover:text-white"
              >
                All {projects.length} projects <ArrowRight size={15} />
              </a>
            </li>
          </ul>

          {/* Live preview of the project under the pointer. */}
          <div className="flex flex-col border-l border-white/10 bg-white/[.03] p-4">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]">
              {preview.image ? (
                <img key={preview.slug} src={`${base}${preview.image}`} alt="" className="h-full w-full animate-fade object-cover object-top" />
              ) : (
                // Drawn at full size, then scaled down to fit the small preview.
                <div key={preview.slug} className="h-full animate-fade">
                  <div className="h-[200%] w-[200%] origin-top-left scale-50">
                    <ProjectVisual p={preview} />
                  </div>
                </div>
              )}
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">{preview.domain}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/75">{preview.tagline}</p>
            {preview.metric && (
              <p className="mt-auto pt-4">
                <span className="text-2xl font-bold">{preview.metric.value}</span>
                <span className="ml-2 text-xs text-white/50">{preview.metric.label}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
