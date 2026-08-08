import { useAppContext } from '../contexts/AppContext'
import HotelCard from '../components/HotelCard'

export default function Hotels() {
  const { filteredHotels, addToCart, searchQuery, setSearchQuery, destination, setDestination, maxPrice, setMaxPrice, destinations } = useAppContext()

  return (
    <section className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h2 className="fw-bold">Discover exceptional hotels</h2>
          <p className="text-secondary">Browse luxury stays with personalized filters and curated amenities.</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <input
            type="text"
            className="form-control form-control-dark"
            placeholder="Search by hotel or feature"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select className="form-select form-select-dark" value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">All locations</option>
            {destinations.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <input
            type="number"
            className="form-control form-control-dark"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
      <div className="row gy-4">
        {filteredHotels.length ? (
          filteredHotels.map((hotel) => (
            <div key={hotel.id} className="col-lg-4 col-md-6">
              <HotelCard hotel={hotel} onAdd={addToCart} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5 text-secondary">
            No hotels found. Adjust your filters to explore more options.
          </div>
        )}
      </div>
    </section>
  )
}
