import { Link } from "react-router-dom";
import site from "@/data/site.json";

export function EstimateCta() {
  return (
    <section className="estimate-cta">
      <div className="container-site">
        <p className="eyebrow estimate-cta-eyebrow">
          <span className="eyebrow-mark" />
          Estimate request
        </p>
        <h2>Ready to Start Your Project?</h2>
        <p>Tell us more and someone from our team will get back to you shortly.</p>
        <Link className="btn btn-primary estimate-cta-button" to="/contact#estimate">
          Request an Estimate Today!
          <span className="cta-button-arrow" aria-hidden="true">→</span>
        </Link>
        <a className="cta-call" href={`tel:${site.utility.phoneHref}`}>
          Or call us today: {site.utility.phone}
        </a>
      </div>
    </section>
  );
}
