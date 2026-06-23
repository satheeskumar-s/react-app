import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="empty-state">
      <p className="eyebrow">404</p>
      <h3>Page not found</h3>
      <p className="page-description">The requested route does not exist in this demo app.</p>
      <Link className="primary-button" to="/app">
        Go back home
      </Link>
    </section>
  )
}
