/**
 * Gentle scroll-reveal.
 * Elements with [data-reveal] fade and rise into place once, when they enter the viewport.
 * Add data-reveal-delay="1|2|3" for a small stagger.
 * Visitors who prefer reduced motion see everything immediately (handled in CSS too).
 *
 * Runs on every page, including pages reached through client-side navigation (ClientRouter).
 */
let observer: IntersectionObserver | undefined;

function initReveal() {
  observer?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  items.forEach((el) => observer?.observe(el));
}

document.addEventListener('astro:page-load', initReveal);
