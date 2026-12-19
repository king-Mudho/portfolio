import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, AtSign, Copy, CornerDownLeft, FolderGit2, Github, Hash, Linkedin, Moon, Search } from 'lucide-react';
import { profile, projects } from '../data/content';

interface Item {
  id: string;
  label: string;
  hint: string;
  group: 'Go to' | 'Projects' | 'Actions';
  icon: typeof Search;
  keywords?: string;
  run: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onOpenProject: (slug: string) => void;
  onToggleTheme: () => void;
}

const sections = [
  ['top', 'Home'],
  ['work', 'Selected work'],
  ['projects', 'All projects'],
  ['experience', 'Experience'],
  ['stack', 'Stack'],
  ['contact', 'Contact'],
];

export default function CommandPalette({ open, onClose, onOpenProject, onToggleTheme }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    return [
      ...sections.map(([id, label]) => ({ id: `s-${id}`, label, hint: 'Section', group: 'Go to' as const, icon: Hash, run: go(id) })),
      ...projects.map((p) => ({ id: `p-${p.slug}`, label: p.title, hint: p.domain, keywords: `${p.tagline} ${p.stack.join(' ')}`, group: 'Projects' as const, icon: FolderGit2, run: () => onOpenProject(p.slug) })),
      { id: 'a-copy', label: 'Copy email address', hint: profile.email, group: 'Actions', icon: Copy, run: () => navigator.clipboard?.writeText(profile.email) },
      { id: 'a-mail', label: 'Send an email', hint: 'Opens your mail app', group: 'Actions', icon: AtSign, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'a-gh', label: 'Open GitHub', hint: `@${profile.githubUser}`, group: 'Actions', icon: Github, run: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'a-li', label: 'Open LinkedIn', hint: 'in/danymudho', group: 'Actions', icon: Linkedin, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { id: 'a-theme', label: 'Toggle light / dark theme', hint: 'Appearance', group: 'Actions', icon: Moon, run: onToggleTheme },
    ];
  }, [onOpenProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.hint} ${i.group} ${i.keywords ?? ''}`.toLowerCase().includes(s));
  }, [items, q]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setQ('');
      setActive(0);
      d.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function choose(i: Item | undefined) {
    if (!i) return;
    onClose();
    // Let the dialog close before scrolling or opening another dialog.
    setTimeout(i.run, 30);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(filtered[active]);
    }
  }

  let lastGroup = '';
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-rise"
      aria-label="Command menu"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={16} className="shrink-0 text-muted" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search projects, sections and actions…"
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={filtered[active] ? `cmdk-${filtered[active].id}` : undefined}
        />
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">ESC</kbd>
      </div>
      <ul ref={listRef} id="cmdk-list" role="listbox" className="max-h-[min(24rem,55dvh)] overflow-y-auto p-2">
        {filtered.map((item, i) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          const Icon = item.icon;
          return (
            <li key={item.id} role="presentation">
              {header && <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{header}</p>}
              <div
                id={`cmdk-${item.id}`}
                role="option"
                aria-selected={i === active}
                data-index={i}
                onMouseMove={() => setActive(i)}
                onClick={() => choose(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i === active ? 'bg-ink/[.07]' : ''}`}
              >
                <Icon size={15} className={i === active ? 'text-accent' : 'text-muted'} />
                <span className="flex-1 truncate">{item.label}</span>
                <span className="hidden truncate text-xs text-muted sm:block">{item.hint}</span>
                {i === active && <CornerDownLeft size={13} className="text-muted" />}
              </div>
            </li>
          );
        })}
        {filtered.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted">No results for "{q}"</li>}
      </ul>
      <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
        <span>↑↓ move</span>
        <span>↵ open</span>
        <span className="ml-auto flex items-center gap-1">
          {filtered.length} results <ArrowRight size={10} />
        </span>
      </div>
    </dialog>
  );
}
