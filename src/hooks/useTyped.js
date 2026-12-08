import { useEffect } from 'react';
import Typed from 'typed.js';

// Runs typed.js on the referenced element. Options are read once on mount.
// With reduced motion requested, shows the first string statically instead.
export default function useTyped(ref, options) {
  useEffect(() => {
    if (!ref.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ref.current.textContent = options.strings[0];
      return;
    }

    const typed = new Typed(ref.current, options);
    return () => typed.destroy();
  }, []);
}
