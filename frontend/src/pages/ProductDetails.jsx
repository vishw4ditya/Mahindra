import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api, { uploadsUrl } from "../api/axios";
import PublicLayout from "../components/PublicLayout";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [reviews, setReviews] = useState([]);

  const [enquiry, setEnquiry] = useState({ name: "", mobileNo: "", address: "", message: "" });
  const [enquiryStatus, setEnquiryStatus] = useState("");

  const [review, setReview] = useState({ name: "", email: "", comment: "" });
  const [reviewStatus, setReviewStatus] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
      setActiveImg(res.data.mainImage);
    });
    api.get(`/reviews/product/${id}`).then((res) => setReviews(res.data));
  }, [id]);

  async function submitEnquiry(e) {
    e.preventDefault();
    setEnquiryStatus("sending");
    try {
      await api.post("/enquiries", { productId: id, ...enquiry });
      setEnquiryStatus("success");
      setEnquiry({ name: "", mobileNo: "", address: "", message: "" });
    } catch {
      setEnquiryStatus("error");
    }
  }

  async function submitReview(e) {
    e.preventDefault();
    setReviewStatus("sending");
    try {
      await api.post("/reviews", { productId: id, ...review });
      setReviewStatus("success");
      setReview({ name: "", email: "", comment: "" });
    } catch {
      setReviewStatus("error");
    }
  }

  if (!product) {
    return (
      <PublicLayout>
        <div className="container section">Loading…</div>
      </PublicLayout>
    );
  }

  const gallery = [product.mainImage, ...product.images].filter(Boolean);

  return (
    <PublicLayout>
      <section className="container section product-details">
        <div className="product-details-grid">
          <div className="gallery">
            <img className="main-img" src={uploadsUrl(activeImg)} alt={product.productName} />
            {gallery.length > 1 && (
              <div className="thumbs">
                {gallery.map((f) => (
                  <img
                    key={f}
                    src={uploadsUrl(f)}
                    className={f === activeImg ? "active" : ""}
                    onClick={() => setActiveImg(f)}
                    alt=""
                  />
                ))}
              </div>
            )}
          </div>

          <div className="details">
            <h1>{product.productName}</h1>
            {product.price > 0 && <p className="price">Rs. {product.price}/-</p>}
            <table className="spec-table">
              <tbody>
                {product.model && <tr><th>Model</th><td>{product.model}</td></tr>}
                {product.purificationBy && <tr><th>Purification By</th><td>{product.purificationBy}</td></tr>}
                {product.activatedMineralCartridgeMode && <tr><th>Cartridge Mode</th><td>{product.activatedMineralCartridgeMode}</td></tr>}
                {product.storageVol && <tr><th>Storage Volume</th><td>{product.storageVol}</td></tr>}
                {product.dimensions && <tr><th>Dimensions</th><td>{product.dimensions}</td></tr>}
                {product.onlineTdsMeter && <tr><th>Online TDS Meter</th><td>{product.onlineTdsMeter}</td></tr>}
                {product.multiStage && <tr><th>Multi Stage</th><td>{product.multiStage}</td></tr>}
              </tbody>
            </table>
            {product.details && (
              <div className="prose" dangerouslySetInnerHTML={{ __html: product.details }} />
            )}
          </div>
        </div>

        <div className="details-panels">
          <div className="panel">
            <h3>Enquire About This Product</h3>
            <form onSubmit={submitEnquiry} className="stacked-form">
              <input required placeholder="Your Name" value={enquiry.name}
                onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })} />
              <input required placeholder="Mobile Number" value={enquiry.mobileNo}
                onChange={(e) => setEnquiry({ ...enquiry, mobileNo: e.target.value })} />
              <input placeholder="Address" value={enquiry.address}
                onChange={(e) => setEnquiry({ ...enquiry, address: e.target.value })} />
              <textarea required placeholder="Message" value={enquiry.message}
                onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })} />
              <button className="btn-primary" disabled={enquiryStatus === "sending"}>
                {enquiryStatus === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
              {enquiryStatus === "success" && <p className="form-success">Enquiry sent — we'll be in touch.</p>}
              {enquiryStatus === "error" && <p className="form-error">Something went wrong. Please try again.</p>}
            </form>
          </div>

          <div className="panel">
            <h3>Reviews</h3>
            {reviews.length ? (
              <ul className="review-list">
                {reviews.map((r) => (
                  <li key={r._id}>
                    <strong>{r.name}</strong>
                    <p>{r.comment}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No reviews yet — be the first to review this product.</p>
            )}
            <form onSubmit={submitReview} className="stacked-form">
              <input required placeholder="Your Name" value={review.name}
                onChange={(e) => setReview({ ...review, name: e.target.value })} />
              <input placeholder="Email (optional)" value={review.email}
                onChange={(e) => setReview({ ...review, email: e.target.value })} />
              <textarea required placeholder="Your review" value={review.comment}
                onChange={(e) => setReview({ ...review, comment: e.target.value })} />
              <button className="btn-outline" disabled={reviewStatus === "sending"}>
                {reviewStatus === "sending" ? "Submitting…" : "Submit Review"}
              </button>
              {reviewStatus === "success" && <p className="form-success">Thanks — your review is pending approval.</p>}
              {reviewStatus === "error" && <p className="form-error">Something went wrong. Please try again.</p>}
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
