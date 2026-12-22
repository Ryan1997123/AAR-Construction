import { Link } from "react-router-dom";
import { SITE } from "@/config/site";

type EstimateCtaProps = {
  label?: string;
  title?: string;
  button?: string;
  call?: string;
  showCall?: boolean;
  variant?: "light" | "dark";
};

export function EstimateCta({
  label = "Estimate request",
  title = "Ready to Start Your Project?",
  button = "Request an Estimate Today! →",
  call = `Or call us today: ${SITE.phone.display}`,
  showCall = true,
  variant = "dark",
}: EstimateCtaProps) {
  const buttonLabel = button.replace(/\s*→\s*$/, "");

  return (
    <section className={`estimate-cta${variant === "light" ? " estimate-cta--light" : ""}`}>
      <div className="container-site">
        {variant === "dark" && (
          <p className="eyebrow estimate-cta-eyebrow">
            <span className="eyebrow-mark" />
            {label}
          </p>
        )}
        <h2>{title}</h2>
        <p>Tell us more and someone from our team will get back to you shortly.</p>
        <Link className="btn btn-primary estimate-cta-button" to="/contact#estimate">
          {buttonLabel}
          <span className="cta-button-arrow" aria-hidden="true">→</span>
        </Link>
        {showCall && (
          <a className="cta-call" href={SITE.phone.href}>
            {call}
          </a>
        )}
      </div>
    </section>
  );
}
