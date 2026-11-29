export const ALLOWED_DEAL_TYPES = ['sale', 'exchange', 'rent', 'other'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UA_PHONE_RE = /^(\+?380|0)\d{9}$/;

export function validate({ title, email, phone, dealType, message } = {}) {
  const errors = {};

  const trimmedTitle = String(title ?? '').trim();
  if (!trimmedTitle) {
    errors.title = 'Вкажіть тему звернення';
  } else if (trimmedTitle.length < 3) {
    errors.title = 'Тема закоротка (мінімум 3 символи)';
  }

  const trimmedEmail = String(email ?? '').trim();
  if (!trimmedEmail) {
    errors.email = 'Вкажіть електронну пошту';
  } else if (!EMAIL_RE.test(trimmedEmail)) {
    errors.email = 'Некоректна адреса пошти (приклад: name@domain.ua)';
  }

  const normalizedPhone = String(phone ?? '').replace(/[\s()-]/g, '');
  if (!normalizedPhone) {
    errors.phone = 'Вкажіть контактний телефон';
  } else if (!UA_PHONE_RE.test(normalizedPhone)) {
    errors.phone = 'Введіть український номер у форматі +380XXXXXXXXX або 0XXXXXXXXX';
  }

  if (!ALLOWED_DEAL_TYPES.includes(dealType)) {
    errors.dealType = 'Оберіть тип пропозиції зі списку';
  }

  const trimmedMessage = String(message ?? '').trim();
  if (!trimmedMessage) {
    errors.message = 'Напишіть повідомлення';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Повідомлення закоротке (мінімум 10 символів)';
  }

  return errors;
}
