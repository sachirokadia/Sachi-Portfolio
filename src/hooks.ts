import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Types out `text` one character at a time once `start` is true.
 * With prefers-reduced-motion, the full text appears instantly.
 */
export function useTypewriter(text: string, start = true, speed = 16): string {
  const reduce = useReducedMotion();
  const [n, setN] = useState(() =>
    reduce ? text.length : 0,
  );

  useEffect(() => {
    if (reduce) {
      setN(text.length);
      return;
    }
    if (!start) return;
    setN(0);
    if (text.length === 0) return;
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, speed);
    return () => window.clearInterval(id);
  }, [text, start, speed, reduce]);

  return text.slice(0, n);
}
