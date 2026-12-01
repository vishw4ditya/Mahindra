import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data));
  }, []);

  const cards = stats
    ? [
        { label: "Total Products", value: stats.products, to: "/admin/products" },
        { label: "Total Enquiries", value: stats.enquiries, to: "/admin/enquiries" },
        { label: "Total Reviews", value: stats.reviews, to: "/admin/reviews" },
        { label: "Pending Reviews", value: stats.pendingReviews, to: "/admin/reviews" },
        { label: "Contact Messages", value: stats.messages, to: "/admin/messages" },
        { label: "Branches", value: stats.branches, to: "/admin/branches" },
      ]
    : [];

  return (
    <AdminLayout title="Dashboard">
      {!stats ? (
        <p>Loading…</p>
      ) : (
        <div className="stat-grid">
          {cards.map((c) => (
            <Link key={c.label} to={c.to} className="stat-card">
              <span className="stat-value">{c.value}</span>
              <span className="stat-label">{c.label}</span>
            </Link>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
