import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Cart() {
  const { cart, removeFromCart } = useAppContext()
  const navigate = useNavigate()
  const total = cart.reduce((sum, hotel) => sum + hotel.price, 0)

  return (
    <section className="container py-5">
      <div className="row gy-4">
        <div className="col-lg-8">
          <div className="card card-glass border-0 shadow-lg p-4">
            <h2 className="fw-bold mb-3">Your Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-5 text-secondary">
                <p>No hotel selected yet.</p>
                <Link className="btn btn-gold" to="/hotels">
                  Browse Hotels
                </Link>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {cart.map((hotel) => (
                  <div key={hotel.id} className="list-group-item bg-transparent border-bottom border-secondary py-3">
                    <div className="d-flex align-items-center gap-3">
                      <img src={hotel.image} alt={hotel.name} className="rounded" style={{ width: 96, height: 72, objectFit: 'cover' }} />
                      <div className="flex-grow-1">
                        <h5 className="mb-1 text-white">{hotel.name}</h5>
                        <p className="mb-1 text-secondary">{hotel.location}</p>
                        <small className="text-gold">${hotel.price} / night</small>
                      </div>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(hotel.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card card-glass border-0 shadow-lg p-4 h-100">
            <h4 className="text-gold">Booking total</h4>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-secondary">Subtotal</span>
              <strong>${total}</strong>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="text-secondary">Service fee</span>
              <strong>$0</strong>
            </div>
            <div className="border-top border-secondary pt-3 mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <span>Total</span>
                <strong>${total}</strong>
              </div>
            </div>
            <button className="btn btn-gold w-100" disabled={cart.length === 0} onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
