import { useRef, useState } from 'react';
import { validate } from '../utils/validate.js';
import { Alert } from './Alert.jsx';
import { Button } from './Button.jsx';
import { Field } from './Field.jsx';

const INITIAL_VALUES = {
  title: '',
  email: '',
  phone: '',
  dealType: '',
  message: '',
};

const FEEDBACK_FIELDS = ['title', 'email', 'phone', 'dealType', 'message'];

/**
 * Support feedback form section with client-side validation and accessible status feedback.
 */
export function FeedbackForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    const firstInvalidName = FEEDBACK_FIELDS.find((name) => Boolean(validationErrors[name]));
    if (firstInvalidName) {
      setSubmitted(false);
      formRef.current?.elements.namedItem(firstInvalidName)?.focus();
      return;
    }

    console.log('Дані форми зворотного зв’язку:', values);
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(true);
  }

  return (
    <section id="feedback" className="feedback-section" aria-labelledby="feedback-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ЗВОРОТНИЙ ЗВ’ЯЗОК</p>
          <h2 id="feedback-heading">Написати до підтримки</h2>
        </div>
        <p className="section-note">Відповімо на пошту або телефон</p>
      </div>
      <div className="feedback">
        <form ref={formRef} id="feedback-form" className="feedback__form" noValidate onSubmit={handleSubmit}>
          <div className="feedback__row">
            <Field
              id="feedback-title"
              label="Тема звернення"
              name="title"
              type="text"
              value={values.title}
              error={errors.title}
              placeholder="Наприклад: Питання щодо оренди"
              onChange={handleChange}
            />
            <Field
              id="feedback-email"
              label="Електронна пошта"
              name="email"
              type="email"
              value={values.email}
              error={errors.email}
              placeholder="name@domain.ua"
              onChange={handleChange}
            />
          </div>
          <div className="feedback__row">
            <Field
              id="feedback-phone"
              label="Контактний телефон"
              name="phone"
              type="tel"
              value={values.phone}
              error={errors.phone}
              placeholder="+380XXXXXXXXX або 0XXXXXXXXX"
              onChange={handleChange}
            />
            <div className={errors.dealType ? 'field field--invalid' : 'field'}>
              <label className="field__label" htmlFor="feedback-deal-type">
                Тип пропозиції
              </label>
              <select
                className="field__input"
                id="feedback-deal-type"
                name="dealType"
                value={values.dealType}
                aria-invalid={errors.dealType ? true : undefined}
                aria-describedby={errors.dealType ? 'feedback-deal-type-error' : undefined}
                onChange={handleChange}
              >
                <option value="">Оберіть тип</option>
                <option value="sale">Купівля / продаж</option>
                <option value="exchange">Обмін</option>
                <option value="rent">Оренда</option>
                <option value="other">Загальне питання</option>
              </select>
              {errors.dealType && (
                <span className="field__error" id="feedback-deal-type-error" role="alert">
                  <span aria-hidden="true">⚠</span>
                  <span>{errors.dealType}</span>
                </span>
              )}
            </div>
          </div>
          <div className={errors.message ? 'field field--invalid' : 'field'}>
            <label className="field__label" htmlFor="feedback-message">
              Повідомлення
            </label>
            <textarea
              className="field__input feedback__textarea"
              id="feedback-message"
              name="message"
              value={values.message}
              placeholder="Опишіть детальніше ваше питання або пропозицію..."
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? 'feedback-message-error' : undefined}
              onChange={handleChange}
            />
            {errors.message && (
              <span className="field__error" id="feedback-message-error" role="alert">
                <span aria-hidden="true">⚠</span>
                <span>{errors.message}</span>
              </span>
            )}
          </div>
          <div className="feedback__actions">
            <Button type="submit" variant="primary">
              Надіслати повідомлення
            </Button>
          </div>
          <div className="feedback__status" id="feedback-status" aria-live="polite">
            {submitted && (
              <Alert variant="success">
                Повідомлення надіслано. Ми відповімо найближчим часом.
              </Alert>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
