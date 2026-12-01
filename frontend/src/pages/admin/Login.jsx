import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-screen">
      <form onSubmit={submit} className="admin-login-card">
        <img src="/logo.jpg" alt="Mahindra Zone" />
        <h2>Welcome to Admin Login</h2>
        <input required placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="form-error">{error}</p>}
        <button className="btn-primary" disabled={loading}>{loading ? "Signing in…" : "Sign In"}</button>
      </form>
    </div>
  );
}
