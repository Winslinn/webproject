const ALERT_ICONS = {
  success: '✓',
  error: '⚠',
  warning: '!',
};

/**
 * Accessible status/alert banner supporting success, error, and warning variants.
 */
export function Alert({ variant = 'warning', className = '', children }) {
  const icon = ALERT_ICONS[variant] ?? '!';
  const role = variant === 'error' ? 'alert' : 'status';
  const alertClass = className ? `alert alert--${variant} ${className}` : `alert alert--${variant}`;

  return (
    <div className={alertClass} role={role}>
      <span aria-hidden="true">{icon}</span>
      <span>{children}</span>
    </div>
  );
}
