/**
 * Reusable BEM button component supporting primary, secondary, and ghost variants.
 */
export function Button({
  variant = 'primary',
  disabled = false,
  type = 'button',
  ariaPressed,
  title,
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      className={`button button--${variant}`}
      disabled={disabled}
      aria-pressed={ariaPressed}
      title={title}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
