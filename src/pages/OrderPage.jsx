import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import { validateOrderForm } from '../utils/formValidation.js'
import FormField from '../components/FormField.jsx'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  product: '',
  comment: '',
  agreement: false,
}

export default function OrderPage() {
  const [searchParams] = useSearchParams()
  const presetProduct = searchParams.get('productId') || ''

  const [products, setProducts] = useState([])
  const [values, setValues] = useState({ ...EMPTY, product: presetProduct })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
  }, [])

  useEffect(() => {
    if (presetProduct) {
      setValues((v) => ({ ...v, product: presetProduct }))
    }
  }, [presetProduct])

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors])

  function handleChange(field, value) {
    setValues((v) => ({ ...v, [field]: value }))
    setErrors((e) => {
      const next = { ...e }
      delete next[field]
      return next
    })
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateOrderForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
    setValues(EMPTY)
  }

  return (
    <section className="section">
      <h1 className="section__title">Оформление заявки</h1>
      <p>
        Заполните контактные данные и выберите интересующий гаджет. Поля,
        отмеченные *, обязательны.
      </p>

      <form
        className="order-form order-form--page"
        onSubmit={handleSubmit}
        noValidate
      >
        <FormField id="name" label="Ваше имя" required error={errors.name}>
          <input
            id="name"
            className="order-form__input"
            type="text"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Иван Иванов"
            autoComplete="given-name"
          />
        </FormField>

        <FormField id="email" label="E-mail" required error={errors.email}>
          <input
            id="email"
            className="order-form__input"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="ivanov@example.com"
            autoComplete="email"
          />
        </FormField>

        <FormField id="phone" label="Телефон" required error={errors.phone}>
          <input
            id="phone"
            className="order-form__input"
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+7 (900) 000-00-00"
            autoComplete="tel"
          />
        </FormField>

        <FormField
          id="product"
          label="Выберите товар"
          required
          error={errors.product}
        >
          <select
            id="product"
            className="order-form__select"
            value={values.product}
            onChange={(e) => handleChange('product', e.target.value)}
          >
            <option value="">-- Выберите товар из списка --</option>
            {products.map((p) => (
              <option key={p.id} value={String(p.id)}>
                {p.title} ({new Intl.NumberFormat('ru-RU').format(p.price)}{' '}
                руб.)
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="comment" label="Комментарий">
          <textarea
            id="comment"
            className="order-form__textarea"
            rows="4"
            value={values.comment}
            onChange={(e) => handleChange('comment', e.target.value)}
            placeholder="Укажите адрес доставки, удобное время и т.д."
          />
        </FormField>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__checkbox-label">
            <input
              type="checkbox"
              checked={values.agreement}
              onChange={(e) => handleChange('agreement', e.target.checked)}
            />
            Я согласен на обработку персональных данных *
          </label>
          {errors.agreement && (
            <span className="order-form__error" role="alert">
              {errors.agreement}
            </span>
          )}
        </div>

        <div className="order-form__actions">
          <button type="submit" className="button button--primary">
            Отправить заявку
          </button>
        </div>
      </form>

      {submitted && !hasErrors && (
        <p className="success-message" role="status">
          Заявка успешно подготовлена! Наш менеджер свяжется с вами.
        </p>
      )}
    </section>
  )
}
