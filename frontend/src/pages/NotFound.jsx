import { Link } from "react-router-dom";
import PublicLayout from "../components/PublicLayout";

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="container section" style={{ textAlign: "center" }}>
        <h2>404 — Page Not Found</h2>
        <p>Sorry, this page doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </PublicLayout>
  );
}
