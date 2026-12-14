export default function FormField({ id, label, required, error, children }) {
  return (
    <div className="order-form__field">
      <label className="order-form__label" htmlFor={id}>
        {label}
        {required && ' *'}
      </label>
      {children}
      {error && (
        <span className="order-form__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
