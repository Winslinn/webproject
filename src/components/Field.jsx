/**
 * Accessible form field component with label association and error state.
 */
export function Field({
  label,
  name,
  id,
  value = '',
  error = '',
  type = 'text',
  placeholder = '',
  autoComplete,
  disabled = false,
  onChange,
}) {
  const inputId = id ?? `field-${name}`;
  const errorId = `${inputId}-error`;
  const fieldClass = [
    'field',
    error ? 'field--invalid' : '',
    disabled ? 'field--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={fieldClass}>
      <label className="field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        className="field__input"
        id={inputId}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={onChange}
      />
      {error && (
        <span className="field__error" id={errorId} role="alert">
          <span aria-hidden="true">⚠</span>
          <span>{error}</span>
        </span>
      )}
    </div>
  );
}
