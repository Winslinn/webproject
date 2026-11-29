/**
 * Reusable BEM button component supporting primary, secondary, and ghost variants.
 */
export function Button({
  variant = 'primary',
  disabled = false,
  type = 'button',
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      className={`button button--${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
