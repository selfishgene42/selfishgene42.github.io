import { useEffect } from 'react';

// Adds `is-visible` to every [data-reveal] element the first time it
// scrolls into view. The fade/slide itself lives in style.css and is
// skipped entirely when the user prefers reduced motion.
// Set a per-element stagger with style={{ '--reveal-delay': '120ms' }}.
export default function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
