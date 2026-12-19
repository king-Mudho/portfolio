import type { ReactNode } from 'react';

interface Props {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, index, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container-site">
        <div className="reveal mb-14 grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_2fr]">
          <p className="eyebrow">
            <span className="text-accent">{index}</span> / {eyebrow}
          </p>
          <div>
            <h2 id={`${id}-title`} className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
