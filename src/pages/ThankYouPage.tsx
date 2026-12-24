import { Link, useSearchParams } from "react-router-dom";
import { SITE } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";

export function ThankYouPage() {
  const [searchParams] = useSearchParams();
  const projectType = searchParams.get("type");
  const projectLabel = projectType === "commercial"
    ? "commercial"
    : projectType === "residential"
      ? "residential"
      : "construction";
  const phoneHref = `tel:${SITE.phone.display.replace(/\D/g, "")}`;

  return (
    <main id="main-content">
      <section className="thank-you-page">
        <div className="container-site">
          <p className="section-label eyebrow">
            <span className="eyebrow-mark" />
            Inquiry received
          </p>
          <Reveal as="h1">Thank you for reaching out.</Reveal>
          <p>Our team will be in touch about your {projectLabel} project shortly.</p>
          <Link className="btn btn-primary" to="/">Return to home <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="thank-you-next" aria-labelledby="thank-you-next-title">
        <div className="container-site">
          <p className="section-label eyebrow"><span className="eyebrow-mark" />Next steps</p>
          <h2 id="thank-you-next-title">What happens next</h2>
          <ol className="thank-you-steps">
            <li className="process-step">
              <p className="eyebrow process-step__number">Step 01</p>
              <h3>We review your inquiry</h3>
              <p className="process-step__description">Our team goes through your project details, drawings and timeline.</p>
            </li>
            <li className="process-step">
              <p className="eyebrow process-step__number">Step 02</p>
              <h3>We get back to you shortly</h3>
              <p className="process-step__description">By phone or email, from <a href={SITE.email.href}>{SITE.email.display}</a>.</p>
            </li>
            <li className="process-step">
              <p className="eyebrow process-step__number">Step 03</p>
              <h3>Consultation and site walkthrough</h3>
              <p className="process-step__description">Meet with one of our team members to discuss existing conditions, scope of work, and timeline requirements.</p>
            </li>
          </ol>
          <div className="thank-you-call">
            <p>Need us sooner? Call <a href={phoneHref}>{SITE.phone.display}</a>.</p>
            <a className="thank-you-call-link" href={phoneHref}>Call AAR <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
