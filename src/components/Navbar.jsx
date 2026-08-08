import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Navbar() {
  const { user, logout, cart } = useAppContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark-custom border-bottom border-gold border-opacity-10">
      <div className="container">
        <Link className="navbar-brand fw-bold text-gold" to="/">
          Golden Stay
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/hotels">
                Hotels
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/cart">
                Cart <span className="badge bg-gold text-dark">{cart.length}</span>
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            {user ? (
              <>
                <span className="text-white">Welcome, <strong>{user.name}</strong></span>
                <Link className="btn btn-outline-gold btn-sm text-gold" to="/profile">
                  Profile
                </Link>
                <button className="btn btn-gold btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-gold btn-sm text-gold" to="/login">
                  Login
                </Link>
                <Link className="btn btn-gold btn-sm" to="/register">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
