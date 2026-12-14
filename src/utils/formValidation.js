export function validateOrderForm(values) {
  const errors = {}

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Введите корректное имя (минимум 2 буквы).'
  }

  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Введите корректный e-mail.'
  }

  const digits = (values.phone || '').replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 12) {
    errors.phone = 'Введите корректный телефон (10–12 цифр).'
  }

  if (!values.product) {
    errors.product = 'Выберите товар из списка.'
  }

  if (!values.agreement) {
    errors.agreement = 'Необходимо согласие на обработку данных.'
  }

  return errors
}
