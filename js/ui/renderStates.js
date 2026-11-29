/**
 * Renders placeholder skeleton cards while listings are loading.
 */
export function renderSkeleton(count = 6) {
  const cardMarkup = `
    <article class="skeleton" aria-hidden="true">
      <div class="skeleton__media"></div>
      <div class="skeleton__body">
        <div class="skeleton__line skeleton__line--title"></div>
        <div class="skeleton__line"></div>
        <div class="skeleton__line skeleton__line--short"></div>
      </div>
      <div class="skeleton__footer">
        <div class="skeleton__pill"></div>
        <div class="skeleton__pill"></div>
      </div>
    </article>`;

  return Array.from({ length: count }, () => cardMarkup).join('');
}

/**
 * Renders an accessible error alert with a retry action button.
 */
export function renderError(error) {
  const details = error?.message ? ` (${error.message})` : '';

  return `
    <div class="catalog-error">
      <div class="alert alert--error catalog-error__alert" role="alert">
        <span aria-hidden="true">⚠</span>
        <span>Не вдалося завантажити оголошення${details}. Перевірте підключення до мережі та спробуйте ще раз.</span>
      </div>
      <button type="button" class="button button--secondary" data-action="retry">
        Спробувати ще раз
      </button>
    </div>`;
}
