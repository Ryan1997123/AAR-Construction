import { Link, useSearchParams } from "react-router-dom";

export function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const projectType = searchParams.get("type");
  const projectLabel = projectType === "commercial"
    ? "commercial"
    : projectType === "residential"
      ? "residential"
      : "construction";

  return (
    <main className="thank-you-page" id="main-content">
      <div className="container-site">
        <p className="section-label eyebrow">
          <span className="eyebrow-mark" />
          Inquiry received
        </p>
        <h1>Thank you for reaching out.</h1>
        <p>Our team will be in touch about your {projectLabel} project shortly.</p>
        <Link className="btn btn-primary" to="/">Return to home <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
