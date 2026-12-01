import { useEffect, useState } from "react";
import api from "../api/axios";
import PublicLayout from "../components/PublicLayout";
import LocationMap from "../components/LocationMap";

export default function ContactUs() {
  const [branches, setBranches] = useState([]);
  const [activeBranch, setActiveBranch] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", number: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get("/branches").then((res) => {
      setBranches(res.data);
      if (res.data.length) setActiveBranch(res.data[0]);
    });
  }, []);

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      await api.post("/contact", form);
      setStatus("success");
      setForm({ name: "", email: "", number: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <PublicLayout>
      <section className="container section">
        <h2 className="page-title">Contact Us</h2>
        <div className="contact-grid">
          <form onSubmit={submit} className="stacked-form panel">
            <input required placeholder="Name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="email" placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input required placeholder="Phone Number" value={form.number}
              onChange={(e) => setForm({ ...form, number: e.target.value })} />
            <input placeholder="Subject" value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea required placeholder="Message" value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button className="btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
            {status === "success" && <p className="form-success">Message sent — thank you.</p>}
            {status === "error" && <p className="form-error">Something went wrong. Please try again.</p>}
          </form>

          <div className="panel">
            <h3>Our Locations</h3>
            <div className="branch-chips">
              {branches.map((b) => (
                <button
                  key={b._id}
                  className={`branch-chip ${activeBranch?._id === b._id ? "active" : ""}`}
                  onClick={() => setActiveBranch(b)}
                >
                  {b.name}
                </button>
              ))}
            </div>

            {activeBranch && (
              <div className="location-detail">
                <h4>{activeBranch.name}</h4>
                {activeBranch.address && <p>{activeBranch.address}</p>}
                {activeBranch.phone && <p>📞 <a href={`tel:${activeBranch.phone}`}>{activeBranch.phone}</a></p>}
                {activeBranch.email && <p>✉ <a href={`mailto:${activeBranch.email}`}>{activeBranch.email}</a></p>}
                <div className="map-wrap">
                  <LocationMap branch={activeBranch} />
                </div>
              </div>
            )}

            {!branches.length && (
              <>
                <p>📞 <a href="tel:18001371862">1800-137-1862</a></p>
                <p>✉ <a href="mailto:info@mahindrazone.in">info@mahindrazone.in</a></p>
              </>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
