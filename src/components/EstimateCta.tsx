import { Link } from "react-router-dom";
import { SITE } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";

type EstimateCtaProps = {
  label?: string;
  title?: string;
  button?: string;
  call?: string;
  showCall?: boolean;
  showLabel?: boolean;
};

export function EstimateCta({
  label = "Estimate request",
  title = "Ready to Start Your Project?",
  button = "Request an Estimate Today! →",
  call = `Or call us today: ${SITE.phone.display}`,
  showCall = true,
  showLabel = true,
}: EstimateCtaProps) {
  const buttonLabel = button.replace(/\s*→\s*$/, "");

  return (
    <section className="estimate-cta">
      <div className="container-site">
        {showLabel && (
          <p className="eyebrow estimate-cta-eyebrow">
            <span className="eyebrow-mark" />
            {label}
          </p>
        )}
        <Reveal as="h2">{title}</Reveal>
        <p>Tell us more and someone from our team will get back to you shortly.</p>
        <Reveal delay={0.1}><Link className="btn btn-primary estimate-cta-button" to="/contact#estimate">
          {buttonLabel}
          <span className="cta-button-arrow" aria-hidden="true">→</span>
        </Link></Reveal>
        {showCall && (
          <a className="cta-call" href={SITE.phone.href}>
            {call}
          </a>
        )}
      </div>
    </section>
  );
}
