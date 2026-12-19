import { ArrowUp } from 'lucide-react';
import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site py-14">
        <p className="font-serif text-[clamp(3rem,11vw,9.5rem)] italic leading-[.9] tracking-tight text-ink/90" aria-hidden>
          Mudhombozi<span className="text-accent">.</span>
        </p>
        <div className="mt-12 flex flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind.
          </p>
          <div className="flex items-center gap-6">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              Email
            </a>
            <a href="#top" className="no-print inline-flex items-center gap-1.5 text-ink">
              Top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
