import PublicLayout from "../components/PublicLayout";

export default function Certificate() {
  return (
    <PublicLayout>
      <section className="container section">
        <h2 className="page-title">Certificate</h2>
        <div className="prose">
          <p>
            Company certifications and accreditations go here. This mirrors the original static
            Certificate page — edit <code>src/pages/Certificate.jsx</code> to add certificate
            images or PDFs.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
