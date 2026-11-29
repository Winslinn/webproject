const ALERT_ICONS = {
  success: '✓',
  error: '⚠',
  warning: '!',
};

/**
 * Accessible status/alert banner supporting success, error, and warning variants.
 */
export function Alert({ variant = 'warning', children }) {
  const icon = ALERT_ICONS[variant] ?? '!';
  const role = variant === 'error' ? 'alert' : 'status';

  return (
    <div className={`alert alert--${variant}`} role={role}>
      <span aria-hidden="true">{icon}</span>
      <span>{children}</span>
    </div>
  );
}
