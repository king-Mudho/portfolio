import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${scrolled || open ? 'bg-black/90 shadow-[0_4px_30px_rgb(0_0_0/.6)] backdrop-blur-md' : 'bg-transparent'}`}>
      <nav className="container-site flex h-[4.5rem] items-center justify-between" aria-label="Main">
        <a href="#home" className="text-2xl font-bold tracking-tight" onClick={() => setOpen(false)}>
          Portfolio
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative py-2 text-[15px] font-medium transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-white after:transition-transform ${
                  active === l.id ? 'text-white after:scale-x-100' : 'text-white/65 after:scale-x-0 hover:text-white hover:after:scale-x-100'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      <div id="mobile-menu" className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? 'max-h-[28rem]' : 'max-h-0'}`}>
        <ul className="container-site flex flex-col pb-4">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`block rounded-lg px-3 py-3 text-lg font-medium transition hover:bg-white/10 ${active === l.id ? 'text-white' : 'text-white/70'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
