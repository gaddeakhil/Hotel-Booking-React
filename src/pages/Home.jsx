import { Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

export default function Home() {
  const { filteredHotels } = useAppContext()
  const featured = filteredHotels.slice(0, 3)

  return (
    <section>
      <div className="hero-hero d-flex align-items-center hero-overlay text-white mb-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-5 fw-bold">Experience luxury stays crafted for the modern traveler.</h1>
              <p className="lead text-secondary">Discover premium hotels, curated amenities, and seamless bookings in one refined destination.</p>
              <Link className="btn btn-gold btn-lg me-3" to="/hotels">
                Explore Hotels
              </Link>
              <Link className="btn btn-outline-gold btn-lg text-gold" to="/profile">
                Your Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Featured Destinations</h2>
            <p className="text-secondary mb-0">Handpicked retreats for unforgettable stays.</p>
          </div>
          <Link to="/hotels" className="btn btn-outline-gold btn-sm text-gold">
            View All Hotels
          </Link>
        </div>

        <div className="row gy-4">
          {featured.map((hotel) => (
            <div key={hotel.id} className="col-md-4">
              <div className="card card-glass border-0 h-100">
                <img src={hotel.image} className="card-img-top" alt={hotel.name} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-white">{hotel.name}</h5>
                  <p className="text-secondary flex-grow-1">{hotel.shortDescription}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="badge bg-gold text-dark">{hotel.location}</span>
                    <Link className="btn btn-sm btn-outline-gold text-gold" to={`/hotels/${hotel.id}`}>
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
