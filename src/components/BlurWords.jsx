import { useReducedMotion } from 'framer-motion';

/**
 * Blur + rise word-by-word reveal — Direction A hero/footer entrance.
 *
 * Driven by pure CSS keyframes (.blur-word-in in index.css) instead of
 * parallel JS MotionValue springs so main-thread TBT stays low at
 * startup while preserving the exact focus-pull visual entrance.
 */
const STAGGER = 0.06;

export function BlurWords({ words, baseDelay = 0, className }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w.text}-${i}`}>
          {reduceMotion ? (
            <span className={`inline-block ${w.className ?? ''}`}>{w.text}</span>
          ) : (
            <span
              className={`blur-word-in inline-block ${w.className ?? ''}`}
              style={{
                animationDelay: `${(baseDelay + i * STAGGER).toFixed(2)}s`,
                willChange: 'transform, filter, opacity',
              }}
            >
              {w.text}
            </span>
          )}
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
