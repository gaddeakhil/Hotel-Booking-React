import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container py-5 text-center text-white">
      <h1 className="display-4 mb-3">404</h1>
      <p className="lead text-secondary">The page you're looking for cannot be found.</p>
      <Link className="btn btn-gold" to="/">
        Return Home
      </Link>
    </section>
  )
}
