import { Check } from 'lucide-react';
import { projects } from '../data/content';
import ProjectLinks from './ProjectLinks';
import Section from './Section';

export default function FeaturedWork() {
  const featured = projects.filter((p) => p.featured);
  return (
    <Section
      id="work"
      index="01"
      eyebrow="Selected work"
      title={
        <>
          Real products, <span className="font-serif font-normal italic">in use</span>.
        </>
      }
      intro="Six systems I designed and built end to end, covering AI diagnosis in the field, national research operations, finance, logistics and education."
    >
      <div className="flex flex-col gap-6">
        {featured.map((p, i) => (
          <article key={p.slug} className="reveal card group grid overflow-hidden transition hover:border-ink/25 lg:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="chip">{p.domain}</span>
                <span className="chip">{p.year}</span>
                {p.live && (
                  <span className="chip !border-accent/40 !text-accent">
                    <span className="mr-1.5 h-1.5 w-1.5 animate-pulseDot rounded-full bg-accent" />
                    Live
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</h3>
              <p className="mt-2 text-lg text-ink/80">{p.tagline}</p>
              <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-6 grid gap-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ProjectLinks p={p} size="md" />
              </div>
            </div>

            <div className="relative flex min-h-[16rem] flex-col justify-between overflow-hidden border-t border-line bg-ink/[.025] p-7 sm:p-10 lg:border-l lg:border-t-0">
              <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden />
              {p.metric && (
                <div className="relative">
                  <p className="font-serif text-7xl italic leading-none tracking-tight text-accent transition duration-500 group-hover:scale-[1.03] sm:text-8xl">
                    {p.metric.value}
                  </p>
                  <p className="eyebrow mt-3">{p.metric.label}</p>
                </div>
              )}
              <div className="relative mt-10 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-md border border-line bg-bg/70 px-2 py-1 font-mono text-[11px] text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
