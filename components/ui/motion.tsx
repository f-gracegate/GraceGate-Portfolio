import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

// Count-up number lives in its own client island (it needs JS); re-exported
// here so existing imports from './ui/motion' keep working.
export { Counter } from './Counter';

/**
 * Fades + lifts content in when it scrolls into view — framer-free.
 * Renders plain markup tagged `data-reveal`; the shared RevealObserver and the
 * CSS in globals.css do the animation. Content is visible by default, so no-JS
 * and reduced-motion visitors see it immediately (no layout shift).
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  style,
  ...rest
}: { delay?: number; y?: number; children?: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      className={`reveal${className ? ` ${className}` : ''}`}
      style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Splits a heading into words that rise in one after another — framer-free. */
export function WordReveal({
  text,
  className,
  delay = 0,
  highlight = [],
}: {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string[];
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {/* Read as one phrase by screen readers and AI agents; the animated words are hidden from them. */}
      <span className="sr-only">{text}</span>
      <span className="reveal-words" data-reveal aria-hidden style={{ '--reveal-delay': `${delay}s` } as CSSProperties}>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className={`reveal-word inline-block ${highlight.some((h) => h.replace(/[.,?]/g, '') === w.replace(/[.,?]/g, '')) ? 'text-shimmer' : ''}`}
              style={{ '--i': i } as CSSProperties}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Section heading block shared by every section. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  highlight,
  description,
  align = 'center',
}: {
  eyebrow: string;
  /** Section number shown before the label, e.g. "03" */
  index?: string;
  title: string;
  highlight?: string[];
  description?: string;
  align?: 'center' | 'left';
}) {
  const center = align === 'center';
  return (
    <div className={`flex flex-col gap-5 ${center ? 'items-center text-center' : 'items-start text-left'}`}>
      <Reveal y={12}>
        <p className="flex items-center gap-3 text-sm text-fg/70">
          {index && <span className="font-display font-semibold text-accent">{index}</span>}
          <span aria-hidden className="h-px w-8 bg-contrast/25" />
          <span>{eyebrow}</span>
        </p>
      </Reveal>
      <h2
        className={`font-display text-3xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl ${center ? 'max-w-3xl' : 'max-w-2xl'}`}
      >
        <WordReveal text={title} highlight={highlight} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className={`text-base leading-relaxed text-fg/70 sm:text-lg ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Plain card with a quiet hover state (no tilt, no cursor spotlight). */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-contrast/[0.07] bg-surface/70 transition-colors duration-300 hover:border-contrast/15 ${className}`}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
