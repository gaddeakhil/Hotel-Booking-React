export default function Footer() {
  return (
    <footer className="py-5 bg-dark-custom text-white mt-auto border-top border-gold border-opacity-10">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h5 className="text-gold">Golden Stay</h5>
            <p className="text-secondary">Luxury hotels, curated stays, seamless booking. Designed for travelers who expect excellence.</p>
          </div>
          <div className="col-md-4 footer-links">
            <h6 className="text-gold">Contact</h6>
            <p className="mb-1">Email: hello@goldenstay.com</p>
            <p className="mb-1">Phone: +1 234 567 890</p>
            <p className="mb-0">Address: 128 Luxe Avenue, New York</p>
          </div>
          <div className="col-md-4 footer-links">
            <h6 className="text-gold">Follow Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-decoration-none">Instagram</a>
              <a href="#" className="text-decoration-none">LinkedIn</a>
              <a href="#" className="text-decoration-none">Twitter</a>
            </div>
          </div>
        </div>
        <div className="text-center text-secondary mt-4">© 2026 Golden Stay. Crafted for premium experiences.</div>
      </div>
    </footer>
  )
}
