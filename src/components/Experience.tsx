import { experience, principles, profile } from '../data/content';
import Section from './Section';

export default function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title={
        <>
          From first spec <span className="font-serif font-normal italic">to production</span>.
        </>
      }
      intro={`Based in ${profile.location}. I work across the whole lifecycle: requirements, architecture, build, testing, deployment and handover.`}
    >
      <ol className="relative">
        {experience.map((e) => (
          <li key={e.role + e.org} className="reveal grid gap-4 border-b border-line py-9 first:pt-0 lg:grid-cols-[1fr_2fr]">
            <p className="font-mono text-sm text-muted">{e.period}</p>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{e.role}</h3>
              <p className="mt-1 text-accent">{e.org}</p>
              <ul className="mt-5 grid gap-2">
                {e.points.map((pt) => (
                  <li key={pt} className="relative pl-5 leading-relaxed text-muted before:absolute before:left-0 before:top-[.7em] before:h-px before:w-2.5 before:bg-muted">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-20">
        <p className="reveal eyebrow mb-6">How I work</p>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <div key={p.title} className="reveal bg-surface p-7" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
