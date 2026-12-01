import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";
import ProductForm from "../../components/ProductForm";

export default function ProductCreate() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(formData) {
    setSubmitting(true);
    setError("");
    try {
      await api.post("/products", formData, { headers: { "Content-Type": "multipart/form-data" } });
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create product");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AdminLayout title="Add Product">
      {error && <p className="form-error">{error}</p>}
      <ProductForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Product" />
    </AdminLayout>
  );
}
