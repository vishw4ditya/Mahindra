import { Link } from "react-router-dom";
import { uploadsUrl } from "../api/axios";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-card-img">
        <img
          src={uploadsUrl(product.mainImage)}
          alt={product.productName}
          onError={(e) => { e.target.src = "/logo_fav.jpg"; }}
        />
      </Link>
      <div className="product-card-body">
        <h3>
          <Link to={`/product/${product._id}`}>{product.productName || "Unnamed Product"}</Link>
        </h3>
        {product.price > 0 && <p className="price">Rs. {product.price}/-</p>}
        <Link to={`/product/${product._id}`} className="btn-outline">View</Link>
      </div>
    </div>
  );
}
