import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Card with a subtle 3D tilt on hover.
 *
 * The tilt is lightweight (max ±4°), uses spring physics,
 * and is purely decorative. It is MOUSE-ONLY: a touch tap fires
 * an emulated mousemove at the tap point, and the emulated mouse
 * never leaves, so without the pointer-type gate the tilt would
 * spring to the tap position and STICK there — the whole card
 * leaning to one side after every arrow tap on a phone (the
 * "box leans" Tamim filmed). Touch never moves the tilt.
 */
export function Card({
  className = '',
  children,
  /* Opt-in per-card spotlight (project cards only): a soft radial
     light that follows the pointer inside the card. Other cards
     (Skills, Services, Experience) never get it. */
  spotlight = false,
  /* Opt-in 1px border spotlight (featured project cards): tracks
     the pointer around the card rim. */
  borderSpotlight = false,
  ...motionProps
}) {
  const ref = useRef(null);
  /* prefers-reduced-motion: motion values driven by useSpring /
     useMotionValue BYPASS <MotionConfig reducedMotion="user">, so the
     tilt needs its own gate — otherwise the card keeps tilting for
     users who asked for reduced motion. */
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 250,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), {
    stiffness: 250,
    damping: 25,
  });

  /* Pointer move drives the tilt — mouse (and pen) only. A touch
     tap fires an emulated pointermove at the tap point, and the
     emulated pointer never leaves the card, so a touch tap would
     tilt the card to the tap position and leave it leaning there
     (the whole box leaning to one side after an arrow tap). */
  const handlePointerMove = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      /* Reduced motion: never move the tilt values off neutral. The
         spotlight position writes below still run — the spotlight
         itself is hidden under reduced motion by the CSS rule. */
      if (!reduceMotion) {
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        mouseX.set(x);
        mouseY.set(y);
      }
      /* Spotlight position for the ::before / ::after radial gradients.
         Style writes only — no layout work. */
      if (spotlight || borderSpotlight) {
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    },
    [mouseX, mouseY, spotlight, borderSpotlight, reduceMotion]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY]);

  const base =
    'relative rounded-xl border border-card bg-card shadow-glass backdrop-blur-md transition-[border-color,box-shadow] duration-300 ease-out sm:rounded-2xl lg:backdrop-blur-xl';
  /* Border steps up one notch on hover (white 8% → 12% dark,
     slate 10% → 12% light); the shadow adds the soft
     accent-tinted lift. No new colour is introduced. */
  const glow = 'hover:border-[var(--card-border-hover)] hover:shadow-glass-hover';

  return (
    <motion.div
      ref={ref}
      className={`${base} ${glow} ${spotlight ? 'card-spotlight' : ''} ${borderSpotlight ? 'card-border-spotlight' : ''} ${className}`}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 800,
      }}
      onPointerMove={handlePointerMove}
      onMouseLeave={handleMouseLeave}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
