import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAppContext()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    setError(null)
    try {
      login({ email, password })
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-glass border-0 shadow-lg p-4">
            <h2 className="fw-bold mb-3">Sign in to Golden Stay</h2>
            <p className="text-secondary mb-4">Enter your credentials to access bookings, cart, and profile.</p>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-white">Email</label>
                <input type="email" className="form-control form-control-dark" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label text-white">Password</label>
                <input type="password" className="form-control form-control-dark" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-gold w-100">
                Login
              </button>
            </form>
            <div className="mt-4 text-center text-secondary">
              Don't have an account? <Link to="/register" className="text-gold">Register</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
