import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { profile, projects, type Project } from '../data/content';
import { domainIcon } from '../data/icons';
import { trackPointer } from '../navigate';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container-site">
        <h2 className="section-title reveal">Featured Projects</h2>
        <p className="reveal mx-auto mt-6 max-w-2xl text-center text-lg text-white/65">
          Real systems I've designed, built and shipped. Hover a project to open it.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} p={p} index={i} />
          ))}
        </div>

        <h3 id="more-projects" className="reveal mt-24 scroll-mt-28 text-center text-2xl font-bold">
          More Projects
        </h3>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => {
            const Icon = domainIcon[p.domain];
            const href = p.live ?? p.repo;
            return (
              <li key={p.slug} id={`project-${p.slug}`} onMouseMove={trackPointer} className="reveal spotlight card group relative flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[.07] text-white/70 transition duration-300 group-hover:rotate-[-6deg] group-hover:bg-white group-hover:text-black">
                    <Icon size={20} />
                  </span>
                  {p.isPrivate ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[.06] px-2.5 py-1 text-xs text-white/55">
                      <Lock size={12} /> Private
                    </span>
                  ) : (
                    <ArrowUpRight size={20} className="text-white/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  )}
                </div>
                <h4 className="mt-5 text-lg font-semibold">
                  {href ? (
                    // Stretched link: the whole card is clickable.
                    <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h4>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/65">{p.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-full bg-white/[.07] px-3 py-1 text-xs font-medium text-white/75">
                      {s}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-14 text-center">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Github size={18} /> See everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  return (
    <article
      id={`project-${p.slug}`}
      onMouseMove={trackPointer}
      className="reveal spotlight card group relative flex flex-col overflow-hidden"
      style={{ transitionDelay: `${(index % 2) * 90}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-white">
        {p.image ? (
          <img
            src={`${import.meta.env.BASE_URL}${p.image}`}
            alt={`Screenshot of ${p.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="h-full bg-[#141414] transition duration-700 ease-out group-hover:scale-[1.04]">
            <ProjectVisual p={p} />
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold backdrop-blur">
          {String(index + 1).padStart(2, '0')} · {p.domain}
        </span>
        {p.live && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-black">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> LIVE
          </span>
        )}

        {/* Hover / focus overlay with the project's actions. */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 [@media(hover:none)]:hidden p-6 opacity-0 backdrop-blur-sm transition duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
          {p.metric && (
            <p className="translate-y-3 text-center transition duration-300 group-focus-within:translate-y-0 group-hover:translate-y-0">
              <span className="block text-4xl font-bold">{p.metric.value}</span>
              <span className="text-sm text-white/70">{p.metric.label}</span>
            </p>
          )}
          <div className="flex translate-y-3 flex-wrap justify-center gap-3 transition delay-75 duration-300 group-focus-within:translate-y-0 group-hover:translate-y-0">
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-solid !px-5 !py-2.5 text-sm">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-2.5 text-sm">
                <Github size={16} /> Source Code
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-2xl font-bold transition group-hover:translate-x-1">{p.title}</h3>
        <p className="mt-1 font-medium text-white/85">{p.tagline}</p>
        <p className="mt-3 flex-1 leading-relaxed text-white/65">{p.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.slice(0, 5).map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/[.07] px-3.5 py-1.5 text-sm font-medium text-white/80">
              {s}
            </span>
          ))}
        </div>
        {/* Always-visible links for touch screens, where there is no hover. */}
        <div className="mt-7 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-sm font-semibold [@media(hover:hover)]:hidden">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              <ExternalLink size={17} /> Live Demo
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              <Github size={17} /> Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
