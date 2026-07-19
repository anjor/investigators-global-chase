import { useEffect, useRef, useState } from 'react';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

interface TypewriterProps {
  text: string;
  /** Milliseconds per character. */
  speed?: number;
  /** Delay before typing starts. */
  delay?: number;
}

/**
 * Classic Carmen Sandiego teletype reveal. Tap the text to skip to the end.
 */
export function Typewriter({ text, speed = 24, delay = 0 }: TypewriterProps) {
  const [count, setCount] = useState(REDUCED_MOTION ? text.length : 0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (REDUCED_MOTION) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    const start = window.setTimeout(() => {
      timer.current = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) window.clearInterval(timer.current);
      }, speed);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer.current);
    };
  }, [text, speed, delay]);

  const done = count >= text.length;

  return (
    <span
      onClick={() => {
        window.clearInterval(timer.current);
        setCount(text.length);
      }}
      style={{ cursor: done ? 'inherit' : 'pointer' }}
    >
      {text.slice(0, count)}
      {!done && <span className="type-cursor">▌</span>}
    </span>
  );
}
