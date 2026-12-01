import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

export default function ReviewsList() {
  const [reviews, setReviews] = useState([]);

  function load() {
    api.get("/reviews").then((res) => setReviews(res.data));
  }

  useEffect(load, []);

  async function toggle(id) {
    await api.patch(`/reviews/${id}/status`);
    load();
  }

  return (
    <AdminLayout title="Reviews">
      <table className="admin-table">
        <thead>
          <tr><th>Date</th><th>Product Code</th><th>Name</th><th>Comment</th><th>Status</th></tr>
        </thead>
        <tbody>
          {reviews.map((r) => (
            <tr key={r._id}>
              <td>{new Date(r.createdAt).toLocaleDateString()}</td>
              <td>{r.productCode}</td>
              <td>{r.name}</td>
              <td>{r.comment}</td>
              <td>
                <button className={`badge ${r.status === "Yes" ? "badge-green" : "badge-gray"}`} onClick={() => toggle(r._id)}>
                  {r.status === "Yes" ? "Approved" : "Pending"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!reviews.length && <p>No reviews yet.</p>}
    </AdminLayout>
  );
}
