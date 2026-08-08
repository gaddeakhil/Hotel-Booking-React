import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { register } = useAppContext()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    setError(null)
    try {
      register({ name, email, password })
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
            <h2 className="fw-bold mb-3">Create your account</h2>
            <p className="text-secondary mb-4">Register quickly and keep your bookings safe in your profile.</p>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-white">Full name</label>
                <input type="text" className="form-control form-control-dark" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label text-white">Email</label>
                <input type="email" className="form-control form-control-dark" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label text-white">Password</label>
                <input type="password" className="form-control form-control-dark" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
              </div>
              <button type="submit" className="btn btn-gold w-100">
                Register
              </button>
            </form>
            <div className="mt-4 text-center text-secondary">
              Already registered? <Link to="/login" className="text-gold">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
