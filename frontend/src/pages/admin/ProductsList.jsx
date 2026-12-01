import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { uploadsUrl } from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    api.get("/products", { params: { all: true } }).then((res) => setProducts(res.data)).finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function toggleStatus(id) {
    await api.patch(`/products/${id}/status`);
    load();
  }

  async function remove(id) {
    if (!window.confirm("Delete this product permanently?")) return;
    await api.delete(`/products/${id}`);
    load();
  }

  return (
    <AdminLayout title="Products">
      <div className="table-toolbar">
        <Link to="/admin/products/new" className="btn-primary">+ Add Product</Link>
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th><th>Code</th><th>Name</th><th>Type</th><th>Price</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td><img className="thumb" src={uploadsUrl(p.mainImage)} alt="" /></td>
                <td>{p.productCode}</td>
                <td>{p.productName}</td>
                <td>{p.type}</td>
                <td>{p.price ? `Rs. ${p.price}` : "—"}</td>
                <td>
                  <button className={`badge ${p.status === "Yes" ? "badge-green" : "badge-gray"}`} onClick={() => toggleStatus(p._id)}>
                    {p.status === "Yes" ? "Active" : "Hidden"}
                  </button>
                </td>
                <td className="row-actions">
                  <Link to={`/admin/products/${p._id}/edit`}>Edit</Link>
                  <button onClick={() => remove(p._id)} className="link-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminLayout>
  );
}
