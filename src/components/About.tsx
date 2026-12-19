import { useEffect, useRef, useState } from 'react';
import { about, experience, stats } from '../data/content';

/** Counts up from 0 the first time the number scrolls into view. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1200, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="section">
        <div className="container-site">
          <h2 className="section-title reveal">About Me</h2>
          <div className="reveal mx-auto mt-12 max-w-4xl space-y-5 text-lg leading-relaxed text-white/80">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="reveal mx-auto mt-14 grid max-w-4xl grid-cols-3 gap-4 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-4xl font-bold sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-2 text-sm font-medium text-white/70 sm:text-base">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="container-site">
          <h2 className="section-title reveal">Experience</h2>
          <ol className="mx-auto mt-12 grid max-w-4xl gap-6">
            {experience.map((e) => (
              <li key={e.role + e.org} className="reveal card p-7 transition hover:-translate-y-1 hover:border-white/25 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{e.role}</h3>
                    <p className="mt-1 font-medium text-white/70">{e.org}</p>
                  </div>
                  <span className="pill hover:bg-white/[.08] hover:text-white/90">{e.period}</span>
                </div>
                <ul className="mt-5 space-y-2 text-white/75">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
