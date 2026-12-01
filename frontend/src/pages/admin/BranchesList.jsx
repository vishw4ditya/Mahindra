import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

const EMPTY_FORM = { name: "", address: "", phone: "", email: "", mapEmbedUrl: "" };

export default function BranchesList() {
  const [branches, setBranches] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function load() {
    api.get("/branches").then((res) => setBranches(res.data));
  }

  useEffect(load, []);

  function startEdit(b) {
    setEditingId(b._id);
    setForm({ name: b.name, address: b.address || "", phone: b.phone || "", email: b.email || "", mapEmbedUrl: b.mapEmbedUrl || "" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/branches/${editingId}`, form);
      } else {
        await api.post("/branches", form);
      }
      cancelEdit();
      load();
    } finally {
      setSubmitting(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this branch?")) return;
    await api.delete(`/branches/${id}`);
    if (editingId === id) cancelEdit();
    load();
  }

  return (
    <AdminLayout title="Branches & Locations">
      <form onSubmit={submit} className="product-form" style={{ maxWidth: 560, marginBottom: 32 }}>
        <div className="form-row">
          <label>
            Branch Name
            <input required placeholder="e.g. BIRATNAGAR" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            Phone
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
        </div>
        <label>
          Address
          <input placeholder="Street, city, district, country" value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </label>
        <div className="form-row">
          <label>
            Email
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label>
            Custom Map Embed URL <span style={{ fontWeight: 400 }}>(optional)</span>
            <input placeholder="Paste a Google Maps embed src, or leave blank" value={form.mapEmbedUrl}
              onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })} />
          </label>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-primary" disabled={submitting}>
            {submitting ? "Saving…" : editingId ? "Save Changes" : "Add Branch"}
          </button>
          {editingId && <button type="button" className="btn-outline" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <table className="admin-table">
        <thead><tr><th>Name</th><th>Address</th><th>Phone</th><th>Actions</th></tr></thead>
        <tbody>
          {branches.map((b) => (
            <tr key={b._id}>
              <td>{b.name}</td>
              <td>{b.address || "—"}</td>
              <td>{b.phone || "—"}</td>
              <td className="row-actions">
                <button onClick={() => startEdit(b)} className="link-danger" style={{ color: "var(--deep)" }}>Edit</button>
                <button onClick={() => remove(b._id)} className="link-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!branches.length && <p>No branches yet.</p>}
    </AdminLayout>
  );
}
