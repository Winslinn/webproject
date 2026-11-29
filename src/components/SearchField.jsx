import { Field } from './Field.jsx';

/**
 * Controlled search input field for filtering catalog listings.
 */
export function SearchField({
  value = '',
  onChange,
  id = 'catalog-search',
  label = 'Пошук оголошень',
  placeholder = 'Назва, опис або місто...',
}) {
  return (
    <Field
      id={id}
      label={label}
      name="search"
      type="search"
      value={value}
      placeholder={placeholder}
      autoComplete="off"
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
}
