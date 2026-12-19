import { useState } from 'react';
import { profile } from '../data/content';

const photo = `${import.meta.env.BASE_URL}profile.jpg`;

export default function Hero() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_35rem_at_50%_0%,rgb(255_255_255/.07),transparent_70%)]" aria-hidden />

      <div className="container-site relative text-center">
        <h1 className="reveal text-4xl font-bold tracking-tight sm:text-6xl">Hi, I'm {profile.shortName}</h1>
        <p className="reveal mt-5 text-xl font-semibold text-white/90 sm:text-2xl" style={{ transitionDelay: '100ms' }}>
          Full-Stack Software Engineer & Founder of {profile.company}
        </p>
        <p className="reveal mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/70" style={{ transitionDelay: '200ms' }}>
          I build reliable web, mobile and AI systems for schools, businesses, farmers and researchers in Zimbabwe and beyond, from the first
          specification to a deployed product.
        </p>

        <div className="reveal mt-10 flex flex-wrap justify-center gap-4" style={{ transitionDelay: '300ms' }}>
          <a href="#projects" className="btn-solid">
            View My Work
          </a>
          <a href="#contact" className="btn-outline">
            Get In Touch
          </a>
        </div>

        <div className="reveal mx-auto mt-14 w-fit rounded-full bg-white/[.08] p-8 sm:p-10" style={{ transitionDelay: '400ms' }}>
          <div className="relative grid h-56 w-56 place-items-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-neutral-700 to-neutral-900 shadow-[0_20px_60px_rgb(0_0_0/.6)] sm:h-72 sm:w-72">
            {hasPhoto ? (
              <img src={photo} alt={`${profile.name} graduating from the University of Zimbabwe, Class of 2025`} onError={() => setHasPhoto(false)} className="h-full w-full object-cover" width={600} height={600} decoding="async" />
            ) : (
              <span className="text-7xl font-bold tracking-tight sm:text-8xl" aria-label={profile.name}>
                {profile.initials}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
