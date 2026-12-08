import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { PhotoLightbox } from './PhotoLightbox';

/**
 * Circular avatar with a themed glow ring.
 *
 * - Dark mode: cyan-accent outer glow + subtle rotating gradient border
 * - Light mode: softer teal shadow, crisp ring
 * - object-position: center 20% keeps the head visible in the crop
 * - Hover: the inner image zooms 1.03× inside its overflow-hidden
 *   frame and the glow lifts slightly; the wrapper never scales and
 *   no clip-path is used, so the rings stay intact (the 2026-11-09
 *   Direction A lesson). Disabled under reduced motion.
 * - Click: the avatar is a real <button> (cursor-zoom-in, focus-visible
 *   ring) that opens the PhotoLightbox — the full portrait over a dark
 *   blurred backdrop. Click anywhere / Escape closes; focus returns
 *   here on close.
 *
 * Accepts either:
 *   (a) An image manifest from virtual:hero-image-manifest (with AVIF/WebP/PNG
 *       srcsets for build mode), or
 *   (b) A plain string URL for dev mode or fallback.
 */
export function Avatar({ src, manifest, alt, className = '' }) {
  const imgStyle = { objectPosition: 'center 20%' };
  const reduceMotion = useReducedMotion();
  /* Subtle hover (see header): inner image zoom + glow lift, both
     gated off entirely under reduced motion — no transform at all. */
  const hoverImg = reduceMotion ? '' : 'transition-transform duration-300 group-hover:scale-[1.03]';
  const hoverGlow = reduceMotion ? '' : 'transition-opacity duration-300 group-hover:opacity-80';
  const imgClass = `h-full w-full object-cover ${hoverImg}`;

  /* Lightbox state; focus returns to the trigger button on close. */
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const triggerRef = useRef(null);
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (wasOpenRef.current && !lightboxOpen) triggerRef.current?.focus();
    wasOpenRef.current = lightboxOpen;
  }, [lightboxOpen]);
  const viewLabel = alt ? `View ${alt.charAt(0).toLowerCase() + alt.slice(1)}` : 'View photo';

  return (
    <>
      <motion.div
        className={`group relative mx-auto ${className}`}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.85, filter: 'blur(6px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        {/* Outer glow ring — gentle float; the photo itself never moves.
            B2: the float used to run on Framer Motion (JS, every
            frame); now a CSS keyframe — identical motion (0 → -6px →
            0 over 6s, ease-in-out), driven by the compositor.
            Gated off entirely under reduced motion. */}
        <div
          className={`absolute -inset-1 rounded-full bg-gradient-to-br from-accent via-[var(--gradient-via)] to-[var(--gradient-to)] opacity-60 blur-md ${hoverGlow} ${reduceMotion ? '' : 'avatar-glow-float'}`}
          aria-hidden
        />
        {/* Gradient border ring — slow conic rotation when motion is allowed */}
        <div
          className={`absolute -inset-[3px] rounded-full opacity-80 ${reduceMotion ? '' : 'avatar-ring-spin'}`}
          style={{
            background:
              'conic-gradient(from 0deg, rgb(var(--accent)), var(--gradient-via), var(--gradient-to), rgb(var(--accent)))',
          }}
          aria-hidden
        />
        {/* White/dark gap ring between border and image */}
        <div className="absolute -inset-[1px] rounded-full bg-surface" aria-hidden />
        {/* Image container — a real button: click opens the lightbox.
            The picture/img inside is unchanged, so the hover zoom and
            the circle crop behave exactly as before. */}
        <button
          type="button"
          ref={triggerRef}
          onClick={() => setLightboxOpen(true)}
          aria-label={viewLabel}
          aria-haspopup="dialog"
          className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-full bg-transparent p-0 shadow-glass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          {manifest && !manifest.dev ? (
            <picture>
              <source type="image/avif" srcSet={manifest.avifSrcset} sizes={manifest.sizes} />
              <source type="image/webp" srcSet={manifest.webpSrcset} sizes={manifest.sizes} />
              <img
                src={manifest.pngFallback}
                alt={alt}
                width={manifest.width}
                height={manifest.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={imgClass}
                style={imgStyle}
              />
            </picture>
          ) : (
            <img
              src={manifest?.src || src}
              alt={alt}
              width={280}
              height={280}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className={imgClass}
              style={imgStyle}
            />
          )}
          {/* Edge-only dark-mode rim vignette so the studio edge blends
              smoothly into the dark ring without touching centre face. */}
          <span
            aria-hidden
            className="avatar-dark-vignette pointer-events-none absolute inset-0 rounded-full"
          />
        </button>
        {/* Subtle desktop hover affordance placed outside overflow-hidden so
            the circular crop never clips it. */}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-2 right-2 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-glass/25 bg-surface-elevated/90 text-heading opacity-0 shadow-glass backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:flex"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </span>
      </motion.div>
      <AnimatePresence>
        {lightboxOpen && (
          <PhotoLightbox
            manifest={manifest}
            src={src}
            alt={alt}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
