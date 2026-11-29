import { getErrorMessage } from '../utils/errors.js';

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
  const message = getErrorMessage(error);

  return `
    <div class="catalog-error">
      <div class="alert alert--error catalog-error__alert" role="alert">
        <span aria-hidden="true">⚠</span>
        <span>${message}</span>
      </div>
      <button type="button" class="button button--secondary" data-action="retry">
        Спробувати ще раз
      </button>
    </div>`;
}

/**
 * Renders an informational alert when no listings match the current query or filters.
 */
export function renderEmpty() {
  return `
    <div class="listing-grid__empty">
      <div class="alert alert--warning" role="status">
        <span aria-hidden="true">!</span>
        <span>За вашим запитом нічого не знайдено.</span>
      </div>
    </div>`;
}
