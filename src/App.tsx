import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import CommandPalette from './components/CommandPalette';
import Contact from './components/Contact';
import Experience from './components/Experience';
import FeaturedWork from './components/FeaturedWork';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import ProjectDialog from './components/ProjectDialog';
import Projects from './components/Projects';
import Stack from './components/Stack';
import { projects } from './data/content';
import { useActiveSection, useReveal, useTheme } from './hooks';

const sectionIds = ['top', 'work', 'projects', 'experience', 'stack', 'contact'];

/** Reads ?project=slug so a project can be shared as a link. */
function slugFromUrl() {
  const s = new URLSearchParams(window.location.search).get('project');
  return s && projects.some((p) => p.slug === s) ? s : null;
}

export default function App() {
  const { dark, toggle } = useTheme();
  const active = useActiveSection(sectionIds);
  const [project, setProject] = useState<string | null>(slugFromUrl);
  const [palette, setPalette] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useReveal();

  const openProject = useCallback((slug: string) => setProject(slug), []);
  const closeProject = useCallback(() => setProject(null), []);

  // The page renders after the browser tries to jump to #section, so jump again once mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  // Keep the URL in step with the open project.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (project) url.searchParams.set('project', project);
    else url.searchParams.delete('project');
    window.history.replaceState(null, '', url);
  }, [project]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setProject(null);
        setPalette((o) => !o);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 1.5);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <a href="#work" className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav active={active} dark={dark} onToggleTheme={toggle} onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <FeaturedWork onOpen={openProject} />
        <Projects onOpen={openProject} />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`no-print fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/90 shadow-lg backdrop-blur transition duration-300 hover:border-accent hover:text-accent ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp size={17} />
      </button>

      <ProjectDialog slug={project} onClose={closeProject} onOpen={openProject} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onOpenProject={openProject} onToggleTheme={toggle} />
    </>
  );
}
