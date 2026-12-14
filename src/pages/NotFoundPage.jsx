import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="section not-found">
      <h1 className="section__title">404 — Страница не найдена</h1>
      <p>
        Похоже, такой страницы не существует. Проверьте адрес или вернитесь на
        главную.
      </p>
      <Link to="/" className="button button--primary">
        На главную
      </Link>
    </section>
  )
}
