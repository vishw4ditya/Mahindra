import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <img src="/logo.jpg" alt="Mahindra Zone" className="footer-logo" />
          <p>A perfect water purification system for your home and business.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/certificate">Certificate</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Products</h4>
          <Link to="/products/Domestic Filter">Domestic Filter</Link>
          <Link to="/products/Industrial Plant">Industrial Plant</Link>
          <Link to="/products/Domestic Parts">Domestic Parts</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>📞 <a href="tel:18001371862">1800-137-1862</a></p>
          <p>✉ <a href="mailto:info@mahindrazone.in">info@mahindrazone.in</a></p>
          <Link to="/admin/login" className="admin-link">Admin Login</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mahindra Zone. All rights reserved.</p>
      </div>
    </footer>
  );
}
