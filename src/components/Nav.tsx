import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { profile } from '../data/content';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

interface Props {
  active: string;
  dark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export default function Nav({ active, dark, onToggleTheme, onOpenPalette }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div ref={progressRef} className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-accent" aria-hidden />
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-serif text-lg italic text-bg transition group-hover:bg-accent group-hover:text-accent-ink">
            dm
          </span>
          <span className="hidden whitespace-nowrap text-sm font-medium sm:block md:hidden xl:block">{profile.shortName}</span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition ${
                  active === l.id ? 'bg-ink/[.06] text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="hidden h-9 items-center gap-2 rounded-full border border-line pl-3 pr-1.5 text-sm text-muted transition hover:text-ink lg:inline-flex"
            aria-label="Open command menu"
          >
            <Search size={14} /> Search
            <kbd className="rounded-full bg-ink/[.06] px-2 py-0.5 font-mono text-[10px]">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button
            onClick={onOpenPalette}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-ink lg:hidden"
            aria-label="Search"
          >
            <Search size={16} />
          </button>
          <button
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-ink"
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#contact" className="btn-primary hidden whitespace-nowrap !py-2 sm:inline-flex">
            Hire me
          </a>
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-site h-[calc(100dvh-4rem)] pb-10 pt-6 md:hidden">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.id} className="animate-rise border-b border-line" style={{ animationDelay: `${i * 50}ms` }}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5 text-3xl font-medium">
                  {l.label}
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${profile.email}`} className="btn-primary mt-8 w-full">
            {profile.email}
          </a>
        </div>
      )}
    </header>
  );
}
