import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import PublicLayout from "../components/PublicLayout";

export default function ProductCategory() {
  const { type } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get("/products", { params: { type } })
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [type]);

  return (
    <PublicLayout>
      <section className="container section">
        <h2 className="page-title">{type}</h2>
        {loading ? (
          <p>Loading…</p>
        ) : products.length ? (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        ) : (
          <p>No products found in this category yet.</p>
        )}
      </section>
    </PublicLayout>
  );
}
