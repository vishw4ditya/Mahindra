import { useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../components/AdminLayout";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { admin } = useAuth();
  const [username, setUsername] = useState(admin?.username || "");
  const [name, setName] = useState(admin?.name || "");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  async function submit(e) {
    e.preventDefault();
    setStatus("saving");
    try {
      await api.put("/auth/profile", { username, name, password: password || undefined });
      const stored = JSON.parse(localStorage.getItem("mz_admin"));
      localStorage.setItem("mz_admin", JSON.stringify({ ...stored, username, name }));
      setStatus("success");
      setPassword("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AdminLayout title="Profile">
      <form onSubmit={submit} className="stacked-form panel" style={{ maxWidth: 420 }}>
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          New Password
          <input type="password" placeholder="Leave blank to keep current password" value={password}
            onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="btn-primary" disabled={status === "saving"}>
          {status === "saving" ? "Saving…" : "Save Changes"}
        </button>
        {status === "success" && <p className="form-success">Profile updated.</p>}
        {status === "error" && <p className="form-error">Something went wrong.</p>}
      </form>
    </AdminLayout>
  );
}
