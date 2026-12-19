import { ExternalLink, Github, Lock } from 'lucide-react';
import { profile, projects, type Project } from '../data/content';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container-site">
        <h2 className="section-title reveal">Featured Projects</h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {featured.map((p) => (
            <FeaturedCard key={p.slug} p={p} />
          ))}
        </div>

        <h3 className="reveal mt-20 text-center text-2xl font-bold">More Projects</h3>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug} className="reveal card flex flex-col p-6 transition hover:-translate-y-1 hover:border-white/25">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-lg font-semibold">{p.title}</h4>
                <Links p={p} compact />
              </div>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/70">{p.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-full bg-white/[.08] px-3 py-1 text-xs font-medium text-white/80">
                    {s}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 text-center">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github size={18} /> See everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <article className="reveal card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_25px_50px_-20px_rgb(0_0_0/.8)]">
      <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-white">
        {p.image ? (
          <img
            src={`${import.meta.env.BASE_URL}${p.image}`}
            alt={`Screenshot of ${p.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="h-full bg-[#141414]">
            <ProjectVisual p={p} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold">{p.title}</h3>
          {p.live && <span className="mt-1 shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-black">LIVE</span>}
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-white/75">{p.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.slice(0, 5).map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/[.08] px-3.5 py-1.5 text-sm font-medium text-white/85">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-7 border-t border-white/10 pt-5">
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

function Links({ p, compact = false }: { p: Project; compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex shrink-0 gap-2 text-white/60">
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live site`} className="hover:text-white">
            <ExternalLink size={18} />
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="hover:text-white">
            <Github size={18} />
          </a>
        )}
        {p.isPrivate && <Lock size={16} aria-label="Private repository" className="mt-0.5" />}
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-5 text-sm font-semibold">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white/70">
          <ExternalLink size={17} /> Live Demo
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white/70">
          <Github size={17} /> Source Code
        </a>
      )}
    </div>
  );
}
