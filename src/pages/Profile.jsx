import { useAppContext } from '../contexts/AppContext'

export default function Profile() {
  const { user, bookings } = useAppContext()

  return (
    <section className="container py-5">
      <div className="row gy-4">
        <div className="col-lg-4">
          <div className="card card-glass border-0 shadow-lg p-4">
            <h4 className="text-gold">Your profile</h4>
            <p className="text-secondary mb-3">Manage your bookings and account details.</p>
            <div className="mb-3">
              <strong className="text-white">Name</strong>
              <p className="text-secondary">{user?.name}</p>
            </div>
            <div className="mb-3">
              <strong className="text-white">Email</strong>
              <p className="text-secondary">{user?.email}</p>
            </div>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="card card-glass border-0 shadow-lg p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h4 className="text-gold">Booking history</h4>
                <p className="text-secondary mb-0">Past bookings are stored locally in your browser.</p>
              </div>
            </div>
            {bookings.length ? (
              bookings.map((booking) => (
                <div key={booking.id} className="mb-4 p-3 rounded-4 border border-secondary">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <h5 className="text-white">Booking {booking.id}</h5>
                      <p className="text-secondary mb-0">{booking.date}</p>
                    </div>
                    <span className="badge bg-gold text-dark">{booking.status}</span>
                  </div>
                  <p className="text-secondary mb-2">Total: ${booking.total}</p>
                  <div className="row gx-3 gy-3">
                    {booking.items.map((hotel) => (
                      <div key={hotel.id} className="col-sm-6">
                        <div className="bg-secondary bg-opacity-10 rounded-4 p-3">
                          <strong className="d-block text-white">{hotel.name}</strong>
                          <span className="text-secondary">${hotel.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-5 text-secondary">
                No past bookings yet. Explore hotels and complete a reservation to build your history.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
