import { Link } from 'react-router-dom'

export default function HotelCard({ hotel, onAdd }) {
  return (
    <div className="card card-glass h-100 border-0 overflow-hidden shadow-lg">
      <img src={hotel.image} className="card-img-top" alt={hotel.name} />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="card-title text-white mb-1">{hotel.name}</h5>
            <small>{hotel.location}</small>
          </div>
          <span className="badge bg-gold text-dark">{hotel.rating}★</span>
        </div>
        <p className="card-text text-secondary mb-4">{hotel.shortDescription}</p>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="fs-5 text-gold">${hotel.price}</span>
            <small className="text-secondary">/ night</small>
          </div>
          <div className="d-flex gap-2">
            <Link className="btn btn-outline-gold btn-sm flex-grow-1" to={`/hotels/${hotel.id}`}>
              Details
            </Link>
            <button className="btn btn-gold btn-sm flex-grow-1" onClick={() => onAdd(hotel)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
