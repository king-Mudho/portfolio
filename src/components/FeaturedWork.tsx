import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/content';
import ProjectVisual from './ProjectVisual';
import Section from './Section';

// Bento layout on large screens: wide, narrow / narrow, wide / half, half.
const spans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3'];

export default function FeaturedWork({ onOpen }: { onOpen: (slug: string) => void }) {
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
      intro="Six systems I designed and built end to end, covering AI diagnosis in the field, national research operations, finance, logistics and education. Open any of them for the full story."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {featured.map((p, i) => (
          <Card key={p.slug} p={p} index={i} wide={spans[i] === 'lg:col-span-4'} span={spans[i]} onOpen={onOpen} />
        ))}
      </div>
    </Section>
  );
}

function Card({ p, index, wide, span, onOpen }: { p: Project; index: number; wide: boolean; span: string; onOpen: (s: string) => void }) {
  return (
    <article
      className={`reveal card group relative flex flex-col overflow-hidden transition duration-300 hover:border-ink/25 hover:shadow-[0_30px_60px_-35px_rgb(0_0_0/.55)] ${span} ${
        wide ? 'lg:grid lg:grid-cols-[1.1fr_1fr]' : ''
      }`}
      style={{ transitionDelay: `${(index % 2) * 60}ms` }}
    >
      <div className={`h-56 border-b border-line ${wide ? 'lg:order-2 lg:h-auto lg:min-h-[20rem] lg:border-b-0 lg:border-l' : ''}`}>
        <ProjectVisual p={p} />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-accent">0{index + 1}</span>
          <span className="chip">{p.domain}</span>
          {p.live && (
            <span className="chip !border-accent/40 !text-accent">
              <span className="mr-1.5 h-1.5 w-1.5 animate-pulseDot rounded-full bg-accent" />
              Live
            </span>
          )}
        </div>
        <h3 className="mt-5 text-2xl font-medium tracking-tight sm:text-[1.7rem]">
          {/* Stretched button: the whole card opens the case study. */}
          <button onClick={() => onOpen(p.slug)} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {p.title}
          </button>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{p.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-8">
          {p.metric && (
            <p>
              <span className="block font-serif text-4xl italic leading-none text-accent">{p.metric.value}</span>
              <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-widest text-muted">{p.metric.label}</span>
            </p>
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-accent">
            Case study <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}
