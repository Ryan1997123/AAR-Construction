import { Link } from "react-router-dom";
import site from "@/data/site.json";

type EstimateCtaProps = {
  label?: string;
  title?: string;
  button?: string;
  call?: string;
  showCall?: boolean;
};

export function EstimateCta({
  label = "Estimate request",
  title = "Ready to Start Your Project?",
  button = "Request an Estimate Today! →",
  call = `Or call us today: ${site.utility.phone}`,
  showCall = true,
}: EstimateCtaProps) {
  const buttonLabel = button.replace(/\s*→\s*$/, "");

  return (
    <section className="estimate-cta">
      <div className="container-site">
        <p className="eyebrow estimate-cta-eyebrow">
          <span className="eyebrow-mark" />
          {label}
        </p>
        <h2>{title}</h2>
        <p>Tell us more and someone from our team will get back to you shortly.</p>
        <Link className="btn btn-primary estimate-cta-button" to="/contact#estimate">
          {buttonLabel}
          <span className="cta-button-arrow" aria-hidden="true">→</span>
        </Link>
        {showCall && (
          <a className="cta-call" href={`tel:${site.utility.phoneHref}`}>
            {call}
          </a>
        )}
      </div>
    </section>
  );
}
