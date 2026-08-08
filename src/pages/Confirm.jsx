import { useLocation, Link } from 'react-router-dom'

export default function Confirm() {
  const location = useLocation()
  const booking = location.state?.booking

  if (!booking) {
    return (
      <section className="container py-5 text-center text-secondary">
        <h2>Confirmation unavailable</h2>
        <p>Please complete a checkout first to see your confirmation.</p>
        <Link className="btn btn-gold mt-3" to="/hotels">
          Browse Hotels
        </Link>
      </section>
    )
  }

  return (
    <section className="container py-5">
      <div className="card card-glass border-0 shadow-lg p-5 text-center">
        <span className="badge bg-gold text-dark mb-3">Booking confirmed</span>
        <h2 className="fw-bold mb-3">Thank you, {booking.userName}.</h2>
        <p className="text-secondary mb-4">Your luxury stay has been secured.</p>
        <div className="mb-4">
          <p className="text-white mb-1">Booking ID</p>
          <strong>{booking.id}</strong>
        </div>
        <div className="row gx-4 gy-3 justify-content-center mb-4">
          {booking.items.map((hotel) => (
            <div key={hotel.id} className="col-md-4">
              <div className="card bg-dark border-0 text-white p-3 h-100">
                <img src={hotel.image} alt={hotel.name} className="rounded mb-3" style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                <h6>{hotel.name}</h6>
                <p className="mb-1 text-secondary">${hotel.price}</p>
              </div>
            </div>
          ))}
        </div>
        <Link className="btn btn-gold btn-lg me-2" to="/profile">
          View Profile
        </Link>
        <Link className="btn btn-outline-gold btn-lg text-gold" to="/hotels">
          Continue browsing
        </Link>
      </div>
    </section>
  )
}
