import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Checkout() {
  const { cart, checkout } = useAppContext()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const total = cart.reduce((sum, hotel) => sum + hotel.price, 0)

  const handleCheckout = async () => {
    setError(null)
    setProcessing(true)
    try {
      const booking = checkout()
      setTimeout(() => {
        setProcessing(false)
        navigate('/confirm', { state: { booking } })
      }, 500)
    } catch (err) {
      setProcessing(false)
      setError(err.message)
    }
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card card-glass border-0 shadow-lg p-4">
            <h2 className="fw-bold mb-4">Checkout</h2>
            <div className="mb-4">
              <p className="text-secondary">Review your booking details and confirm your reservation.</p>
              <div className="d-flex justify-content-between mb-2 text-white">
                <span>Item total</span>
                <strong>${total}</strong>
              </div>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <button className="btn btn-gold btn-lg w-100" onClick={handleCheckout} disabled={processing || cart.length === 0}>
              {processing ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
