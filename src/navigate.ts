import type { MouseEvent } from 'react';

/** Scrolls to a project card and briefly highlights it, so the visitor sees where they landed. */
export function goToProject(slug: string) {
  const el = document.getElementById(`project-${slug}`);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('is-highlighted');
  // Restart the highlight animation even when the same card is chosen twice.
  void el.offsetWidth;
  el.classList.add('is-visible', 'is-highlighted');
  window.setTimeout(() => el.classList.remove('is-highlighted'), 2200);
  history.replaceState(null, '', `#project-${slug}`);
}

/** Feeds the pointer position to a card's CSS spotlight (see .spotlight in index.css). */
export function trackPointer(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}
