import { Link } from "react-router-dom";
import site from "@/data/site.json";
import logo from "@/assets/logos/aar-logo-white.webp";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import aiaLogo from "@/assets/logos/aia-member.webp";
import saraLogo from "@/assets/logos/sara.webp";
import facebookIcon from "@/assets/icons/facebook.svg";
import googleIcon from "@/assets/icons/google.svg";
import instagramIcon from "@/assets/icons/instagram.svg";
import linkedInIcon from "@/assets/icons/linkedin.svg";
import { SITE } from "@/config/site";

const socialIcons = {
  instagram: instagramIcon,
  facebook: facebookIcon,
  linkedin: linkedInIcon,
  google: googleIcon,
} as const;

const membershipLogos = {
  "aia-member": aiaLogo,
  sara: saraLogo,
};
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
    <footer className={`site-footer${showAudienceLinks ? "" : " site-footer-compact"}`} id="contact">
      <div className="site-container">
        {showAudienceLinks && (
          <section className="who-we-build" id="who-we-build-for">
            <div className="section-rule">
              <p className="eyebrow"><span className="eyebrow-mark" /> Who we build for</p>
              <h2>Who we build for</h2>
            </div>
            <div className="audience-grid">
              {site.audiences.map((audience, index) => (
                <article className="audience-card" key={audience.title}>
                  <span className="audience-mark" />
                  <span className="eyebrow audience-index">0{index + 1}</span>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <Link to={getAudienceHref(audience.title)}>
                    {audience.title} <img src={arrowIcon} alt="" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="footer-main">
          <div className="footer-brand-column">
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
                  aria-label={`AAR Construction on ${social.name} (opens in a new tab)`}
                >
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
          </div>

          <section className="footer-contact">
            <p className="eyebrow footer-label">Contact</p>
            <a href={SITE.phone.href}>{SITE.phone.display}</a>
            <a href={SITE.email.href}>{SITE.email.display}</a>
            {SITE.offices.map((office) => (
              <address className="footer-office not-italic" key={office.label}>
                <span className="footer-office-label">{office.label}:</span>{" "}
                <a href={office.maps} target="_blank" rel="noopener noreferrer">
                  {office.lines[0]}<br />{office.lines[1]}
                </a>
              </address>
            ))}
            <p>{SITE.hours}</p>
          </section>

          <section className="footer-memberships">
            <p className="eyebrow footer-label">Memberships</p>
            <div className="membership-logos">
              {SITE.memberships.map((membership) => {
                const badge = membership.logo
                  ? <img src={membershipLogos[membership.logo]} alt={membership.name} width="84" height="29" />
                  : <span className="nhca-logo" aria-label={membership.name}>{membership.name}</span>;

                return membership.href
                  ? (
                    <a
                      href={membership.href}
                      key={membership.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${membership.name} (opens in a new tab)`}
                    >
                      {badge}
                    </a>
                  )
                  : <span key={membership.name}>{badge}</span>;
              })}
            </div>
          </section>
        </div>

        <div className="footer-bottom eyebrow">
          <span>© {new Date().getFullYear()} AAR Construction Corp.</span>
          <span>{site.footer.locationLine}</span>
        </div>
      </div>
    </footer>
  );
}
