/**
 * Maps network, HTTP status, and runtime errors to clear Ukrainian messages.
 */
export function getErrorMessage(error) {
  const isOffline =
    (typeof navigator !== 'undefined' && navigator.onLine === false) ||
    Boolean(error?.isNetworkError) ||
    error instanceof TypeError;

  if (isOffline) {
    return "Немає з'єднання з мережею. Перевірте підключення.";
  }

  const status = error?.status;

  if (status === 401) {
    return 'Потрібно ввійти.';
  }

  if (status === 403) {
    return 'Немає доступу.';
  }

  if (status === 404) {
    return 'Дані не знайдено.';
  }

  if (typeof status === 'number' && status >= 500) {
    return 'Сервер тимчасово недоступний. Спробуйте пізніше.';
  }

  return 'Не вдалося завантажити дані. Спробуйте пізніше.';
}
