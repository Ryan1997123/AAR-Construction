import site from "@/data/site.json";
import logo from "@/assets/logos/aar-logo-white.webp";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import aiaLogo from "@/assets/logos/aia-member.webp";
import saraLogo from "@/assets/logos/sara.webp";
import facebookIcon from "@/assets/icons/facebook.svg";
import googleIcon from "@/assets/icons/google.svg";
import instagramIcon from "@/assets/icons/instagram.svg";
import linkedInIcon from "@/assets/icons/linkedin.svg";

const socialIcons: Record<string, string> = {
  "instagram.svg": instagramIcon,
  "facebook.svg": facebookIcon,
  "linkedin.svg": linkedInIcon,
  "google.svg": googleIcon,
};

export function Footer({
  showAudienceLinks = true,
  bidLink = false,
}: {
  showAudienceLinks?: boolean;
  bidLink?: boolean;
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
                  <a href="#contact">
                    {audience.title} <img src={arrowIcon} alt="" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-logo" href="#home" aria-label="AAR Construction home">
              <img src={logo} alt="AAR Construction" width="164" height="77" />
            </a>
            <div className="social-icons" aria-label="Social media">
              {site.socialLinks.map((social) => (
                <span className="social-icon" key={social.label} role="img" aria-label={social.label}>
                  <span
                    className="mask-icon"
                    style={{
                      maskImage: `url("${socialIcons[social.icon]}")`,
                      WebkitMaskImage: `url("${socialIcons[social.icon]}")`,
                    }}
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          </div>

          <section className="footer-contact">
            <p className="eyebrow footer-label">Contact</p>
            <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            {bidLink && <a href="/contact#estimate">Request a bid</a>}
            {site.contact.addresses.map((address) => (
              <p key={address}>{address.split("|").map((line) => <span key={line}>{line}</span>)}</p>
            ))}
            <p>{site.contact.hours}</p>
          </section>

          <section className="footer-memberships">
            <p className="eyebrow footer-label">Memberships</p>
            <div className="membership-logos">
              <img src={aiaLogo} alt="AIA Member" width="84" height="29" />
              <img src={saraLogo} alt="SARA" width="84" height="29" />
              <span className="nhca-logo">NHCA</span>
            </div>
          </section>
        </div>

        <div className="footer-bottom eyebrow">
          <span>{site.footer.copyright}</span>
          <span>{site.footer.locationLine}</span>
        </div>
      </div>
    </footer>
  );
}
