import { Link } from "react-router-dom";
import site from "@/data/site.json";
import logo from "@/assets/logos/aar-logo-white.webp";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import aiaLogo from "@/assets/logos/aia-member.svg";
import saraLogo from "@/assets/logos/sara.webp";
import saraFallback from "@/assets/logos/sara.png";
import chamberLogo from "@/assets/logos/eastchester-tuckahoe-chamber.png";
import epaLogo from "@/assets/logos/epa-lead-safe.webp";
import epaFallback from "@/assets/logos/epa-lead-safe.png";
import manhattanChamberLogo from "@/AAR-Dec29-Update/src/assets/logos/manhattan-chamber.webp";
import manhattanChamberFallback from "@/AAR-Dec29-Update/src/assets/logos/manhattan-chamber.png";
import facebookIcon from "@/assets/icons/facebook.svg";
import googleIcon from "@/assets/icons/google.svg";
import instagramIcon from "@/assets/icons/instagram.svg";
import linkedInIcon from "@/assets/icons/linkedin.svg";
import { EstimateCta } from "@/components/EstimateCta";
import { SITE } from "@/config/site";
import { LineDraw } from "@/components/motion/LineDraw";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";

const socialIcons = {
  instagram: instagramIcon,
  facebook: facebookIcon,
  linkedin: linkedInIcon,
  google: googleIcon,
} as const;

const membershipLogos = {
  "aia-member.svg": { src: aiaLogo },
  sara: { src: saraFallback, webp: saraLogo },
  "eastchester-tuckahoe-chamber.png": { src: chamberLogo },
  "epa-lead-safe": { src: epaFallback, webp: epaLogo },
  "manhattan-chamber": { src: manhattanChamberFallback, webp: manhattanChamberLogo },
} as const;
const audienceLinks: Record<string, string> = SITE.audienceLinks;

function getAudienceHref(title: string) {
  const href = audienceLinks[title];
  if (!href) throw new Error(`Missing footer destination for audience "${title}".`);
  return href;
}

export function Footer({
  showAudienceLinks = true,
}: {
  showAudienceLinks?: boolean;
}) {
  return (
    <>
      {showAudienceLinks && (
        <section className="who-we-build" id="who-we-build-for">
          <div className="site-container">
            <div className="section-rule section-rule--draw">
              <LineDraw className="section-rule__line" />
              <p className="eyebrow"><span className="eyebrow-mark" />Who we build for</p>
              <h2>Who we build for</h2>
            </div>
            <RevealGroup className="audience-grid">
              {site.audiences.map((audience, index) => (
                <Reveal as="article" className="audience-card" key={audience.title}>
                  <LineDraw className="audience-mark" />
                  <span className="eyebrow audience-index">0{index + 1}</span>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <Link to={getAudienceHref(audience.title)}>
                    {audience.title} <img src={arrowIcon} alt="" />
                  </Link>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}
      {showAudienceLinks && <EstimateCta />}
      <footer className={`site-footer${showAudienceLinks ? " site-footer-home" : " site-footer-compact"}`} id="contact">
        <div className="site-container">
        <RevealGroup className="footer-main">
          <Reveal className="footer-brand-column">
            <Link className="footer-logo" to="/" aria-label="AAR Construction home">
              <img src={logo} alt="AAR Construction" width="164" height="77" />
            </Link>
            <div className="social-icons" aria-label="Social media">
              {SITE.social.map((social) => (
                <a
                  className="social-icon"
                  href={social.href}
                  key={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">AAR Construction on {social.name} (opens in a new tab)</span>
                  <span
                    className="mask-icon"
                    style={{
                      maskImage: `url("${socialIcons[social.icon]}")`,
                      WebkitMaskImage: `url("${socialIcons[social.icon]}")`,
                    }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="footer-contact">
            <p className="eyebrow footer-label">Contact</p>
            <a href={SITE.phone.href}>{SITE.phone.display}</a>
            <a href={SITE.email.href}>{SITE.email.display}</a>
            {SITE.offices.map((office) => (
              <address className="footer-office not-italic" key={office.label}>
                <span className="footer-office-label">{office.label}:</span>{" "}
                <a href={office.maps} target="_blank" rel="noopener noreferrer">
                  {office.lines[0]}<br />{office.lines[1]}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </address>
            ))}
            <p>{SITE.hours}</p>
          </Reveal>

          <Reveal className="footer-memberships">
            <p className="eyebrow footer-label">Proud to be a part of</p>
            <div className="membership-logos">
              {SITE.memberships.map((membership) => {
                const logo = membershipLogos[membership.logo];
                return (
                  <a
                    href={membership.href}
                    key={membership.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <picture>
                      {"webp" in logo && <source type="image/webp" srcSet={logo.webp} />}
                      <img src={logo.src} alt={membership.name} width="130" height="40" loading="lazy" />
                    </picture>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                );
              })}
            </div>
          </Reveal>
        </RevealGroup>

        <div className="footer-bottom eyebrow">
          <span>© {Math.max(new Date().getFullYear(), 2027)} AAR Construction Corp.</span>
          <span>{site.footer.locationLine}</span>
        </div>
        </div>
      </footer>
    </>
  );
}
