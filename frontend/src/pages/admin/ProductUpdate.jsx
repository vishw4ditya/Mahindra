import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { uploadsUrl } from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";
import ProductForm from "../../components/ProductForm";

export default function ProductUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [galleryFiles, setGalleryFiles] = useState(null);
  const [galleryUploading, setGalleryUploading] = useState(false);

  function load() {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }

  useEffect(load, [id]);

  async function handleSubmit(formData) {
    setSubmitting(true);
    setError("");
    try {
      await api.put(`/products/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update product");
    } finally {
      setSubmitting(false);
    }
  }

  async function uploadGallery(e) {
    e.preventDefault();
    if (!galleryFiles?.length) return;
    setGalleryUploading(true);
    const fd = new FormData();
    Array.from(galleryFiles).forEach((f) => fd.append("images", f));
    try {
      await api.post(`/products/${id}/images`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      setGalleryFiles(null);
      load();
    } finally {
      setGalleryUploading(false);
    }
  }

  async function removeImage(filename) {
    await api.delete(`/products/${id}/images/${filename}`);
    load();
  }

  if (!product) {
    return <AdminLayout title="Edit Product"><p>Loading…</p></AdminLayout>;
  }

  return (
    <AdminLayout title={`Edit Product — ${product.productName}`}>
      {error && <p className="form-error">{error}</p>}
      <ProductForm
        initial={{
          productCode: product.productCode,
          type: product.type,
          productName: product.productName,
          model: product.model,
          purificationBy: product.purificationBy,
          activatedMineralCartridgeMode: product.activatedMineralCartridgeMode,
          storageVol: product.storageVol,
          dimensions: product.dimensions,
          onlineTdsMeter: product.onlineTdsMeter,
          multiStage: product.multiStage,
          details: product.details,
          price: product.price,
          status: product.status,
          mainImage: product.mainImage,
        }}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Save Changes"
      />

      <div className="panel">
        <h3>Gallery Images</h3>
        {product.images.length ? (
          <div className="gallery-manage">
            {product.images.map((f) => (
              <div key={f} className="gallery-item">
                <img src={uploadsUrl(f)} alt="" />
                <button onClick={() => removeImage(f)} className="link-danger">Remove</button>
              </div>
            ))}
          </div>
        ) : (
          <p>No extra gallery images yet.</p>
        )}
        <form onSubmit={uploadGallery} className="stacked-form">
          <input type="file" accept="image/*" multiple onChange={(e) => setGalleryFiles(e.target.files)} />
          <button className="btn-outline" disabled={galleryUploading}>
            {galleryUploading ? "Uploading…" : "Add Images"}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
