import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import PublicLayout from "../components/PublicLayout";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products", { params: { type: "Industrial Plant" } })
      .then((res) => setPlants(res.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <PublicLayout>
      <section className="hero">
        <div className="container hero-inner">
          <h1>A Perfect Water Purification System</h1>
          <p>Domestic filters, industrial RO plants, spare parts and expert servicing across Nepal.</p>
          <div className="hero-actions">
            <Link to="/products/Domestic Filter" className="btn-primary">Browse Products</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Featured Industrial Plants</h2>
        {loading ? (
          <p>Loading…</p>
        ) : plants.length ? (
          <div className="product-grid">
            {plants.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        ) : (
          <p>No featured plants available right now.</p>
        )}
      </section>

      <section className="container section categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {[
            "Domestic Filter", "Domestic Parts", "Industrial Plant",
            "Industrial Parts", "Home Appliances", "Commercial Parts", "Commercial RO",
          ].map((c) => (
            <Link key={c} to={`/products/${c}`} className="category-card">
              {c}
            </Link>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
