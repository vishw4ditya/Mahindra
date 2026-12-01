import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const productLinks = [
  { to: "/products/Domestic Filter", label: "Domestic Filter" },
  { to: "/products/Domestic Parts", label: "Domestic Parts" },
  { to: "/products/Industrial Plant", label: "Industrial Plant" },
  { to: "/products/Industrial Parts", label: "Industrial Parts" },
  { to: "/products/Home Appliances", label: "Home Appliances" },
  { to: "/products/Commercial Parts", label: "Commercial Parts" },
  { to: "/products/Commercial RO", label: "Commercial RO" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <a href="tel:18001371862">📞 1800-137-1862</a>
          <a href="mailto:info@mahindrazone.in">✉ info@mahindrazone.in</a>
        </div>
      </div>

      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <img src="/logo.jpg" alt="Mahindra Zone" />
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
          ☰
        </button>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About Us</NavLink>

          <div
            className="dropdown"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button className="dropdown-toggle" onClick={() => setProductsOpen((o) => !o)}>
              Products ▾
            </button>
            {productsOpen && (
              <div className="dropdown-menu">
                {productLinks.map((l) => (
                  <Link key={l.to} to={l.to} onClick={() => { setMenuOpen(false); setProductsOpen(false); }}>
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/certificate" onClick={() => setMenuOpen(false)}>Certificate</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</NavLink>
        </nav>
      </div>
    </header>
  );
}
