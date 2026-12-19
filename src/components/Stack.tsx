import { skills } from '../data/content';
import Section from './Section';

export default function Stack() {
  const all = skills.flatMap((s) => s.items);
  return (
    <Section id="stack" index="04" eyebrow="Stack" title="Tools I ship with." intro="The technologies behind the projects above, grouped by layer.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <div key={g.group} className="reveal card p-7" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <h3 className="eyebrow">{g.group}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm transition hover:border-accent hover:text-accent">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" aria-hidden>
        <div className="flex w-max animate-marquee gap-10">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="whitespace-nowrap font-serif text-3xl italic text-muted/70">
              {s} <span className="ml-10 text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
