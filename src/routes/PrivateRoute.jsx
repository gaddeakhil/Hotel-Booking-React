import { Navigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function PrivateRoute({ children }) {
  const { user, loading } = useAppContext()
  if (loading) {
    return (
      <div className="container py-5 text-center text-gold">
        <div className="spinner-border text-gold" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }
  return user ? children : <Navigate to="/login" replace />
}
