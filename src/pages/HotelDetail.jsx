import { useParams, useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function HotelDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hotels, addToCart } = useAppContext()
  const hotel = hotels.find((item) => item.id === id)

  if (!hotel) {
    return (
      <div className="container py-5 text-center text-secondary">
        <h2>Hotel not found</h2>
        <p>The hotel you are looking for does not exist.</p>
      </div>
    )
  }

  return (
    <section className="container py-5">
      <div className="row gy-4">
        <div className="col-lg-7">
          <div className="card card-glass border-0 shadow-lg overflow-hidden">
            <img src={hotel.image} className="card-img-top" alt={hotel.name} />
            <div className="card-body">
              <h1 className="fw-bold text-white">{hotel.name}</h1>
              <p className="text-secondary">{hotel.location}</p>
              <div className="d-flex gap-3 flex-wrap mb-4">
                <span className="badge bg-gold text-dark">{hotel.rating}★ Luxury</span>
                <span className="badge bg-secondary text-white">{hotel.type}</span>
                <span className="badge bg-secondary text-white">{hotel.rooms} rooms</span>
              </div>
              <p className="lead text-white">{hotel.description}</p>
              <div className="mb-4">
                <h5 className="text-gold">Amenities</h5>
                <div className="row gy-2">
                  {hotel.amenities.map((amenity) => (
                    <div key={amenity} className="col-sm-6">
                      <div className="bg-secondary bg-opacity-10 rounded-pill px-3 py-2 text-white">{amenity}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                <div>
                  <p className="mb-1 text-secondary">Price per night</p>
                  <h3 className="text-gold">${hotel.price}</h3>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-outline-gold" onClick={() => navigate('/hotels')}>
                    Back to listings
                  </button>
                  <button className="btn btn-gold" onClick={() => addToCart(hotel)}>
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card card-glass border-0 p-4 h-100 shadow-lg">
            <h5 className="text-gold">Booking summary</h5>
            <p className="text-secondary">Reserve your stay with seamless checkout and premium service.</p>
            <ul className="list-group list-group-flush mb-4">
              <li className="list-group-item bg-transparent border-top-0 border-bottom border-secondary text-white">Check-in: Flexible</li>
              <li className="list-group-item bg-transparent border-bottom border-secondary text-white">Free cancellation</li>
              <li className="list-group-item bg-transparent border-bottom border-secondary text-white">VIP amenities included</li>
              <li className="list-group-item bg-transparent border-bottom border-secondary text-white">24/7 concierge support</li>
            </ul>
            <div className="text-center">
              <button className="btn btn-gold w-100" onClick={() => addToCart(hotel)}>
                Book now for ${hotel.price}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
