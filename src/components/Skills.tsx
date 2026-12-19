import { skills } from '../data/content';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-site">
        <h2 className="section-title reveal">Skills & Technologies</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group} className="reveal card p-8 text-center transition hover:border-white/25">
              <h3 className="text-xl font-semibold">{g.group}</h3>
              <ul className="mt-6 flex flex-wrap justify-center gap-3">
                {g.items.map((s) => (
                  <li key={s} className="pill">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
