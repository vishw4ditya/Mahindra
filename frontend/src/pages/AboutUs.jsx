import PublicLayout from "../components/PublicLayout";

export default function AboutUs() {
  return (
    <PublicLayout>
      <section className="container section">
        <h2 className="page-title">About Us</h2>
        <div className="prose">
          <p>
            Mahindra Zone is a water purification company serving homes and businesses with
            domestic filters, industrial RO plants, spare parts and after-sales service across
            multiple branches.
          </p>
          <p>
            Replace this placeholder with your company's actual story, mission, and team details —
            this page has no dynamic content in the original site, so it's editable directly in
            <code> src/pages/AboutUs.jsx</code>.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
