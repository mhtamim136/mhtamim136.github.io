export function Tag({
  children,
  className = '',
  accent = false,
  count = null,
  button = false,
  active = false,
  onClick,
  ariaLabel,
}) {
  /* Unified height across clickable filter pills and static labels so
     mixed rows align cleanly without jagged vertical steps. */
  const badge =
    typeof count === 'number' && count > 0 ? (
      <span className="ml-1 opacity-70" aria-hidden>
        · {count}
      </span>
    ) : null;
  const tone = active
    ? 'tone-accent border-accent/40 bg-accent/15 text-accent shadow-accent-glow hover:bg-accent/20'
    : accent
      ? 'tone-accent border-accent/35 bg-accent/10 text-accent hover:border-accent/55 hover:bg-accent/20'
      : button
        ? 'border-glass/20 bg-glass/[0.05] text-subtle hover:border-accent/45 hover:bg-accent/10 hover:text-accent hover:shadow-[0_0_12px_rgb(var(--accent)_/_0.18)]'
        : 'border-glass/10 bg-glass/[0.04] text-subtle';
  const motionHover = button
    ? 'hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100'
    : '';
  const classes = `inline-flex min-h-[34px] items-center rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:text-[0.8125rem] ${motionHover} ${tone} ${className}`;
  if (button) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        aria-label={ariaLabel}
        className={`${classes} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ring-offset-surface`}
      >
        {children}
        {badge}
      </button>
    );
  }
  return (
    <span className={classes}>
      {children}
      {badge}
    </span>
  );
}
