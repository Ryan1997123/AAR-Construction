import professionals from "@/data/professionals.json";
import { SITE } from "@/config/site";
import { Link } from "react-router-dom";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import downloadIcon from "@/assets/icons/file-download.svg";
import howWeWorkImage from "@/assets/professionals/pro-how-we-work.webp";
import higherStandardImage from "@/assets/professionals/pro-higher-standard.webp";
import portfolioCover from "@/assets/professionals/pdf-portfolio-cover-placeholder.webp";

function MaskIcon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      className={`mask-icon ${className}`}
      style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}
      aria-hidden="true"
    />
  );
}

const requestPortfolioHref = `${SITE.email.href}?subject=${encodeURIComponent("Request the PDF portfolio")}`;

function Paragraphs({ content }: { content: string | string[] }) {
  const paragraphs = Array.isArray(content) ? content : [content];
  return <>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</>;
}

export function ProfessionalsPage() {
  const [howWeWork, higherStandard, portfolio] = professionals.sections;

  if (!howWeWork || !higherStandard || !portfolio) {
    throw new Error("Professionals page content is incomplete");
  }

  return (
    <main className="professionals-page" id="main-content">
      <section className="professionals-hero" id="home">
        <div className="site-container professionals-hero-grid">
          <div className="professionals-hero-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />{professionals.hero.eyebrow}</p>
            <h1>{professionals.hero.title}</h1>
          </div>
          <div className="professionals-hero-copy">
            <Paragraphs content={professionals.hero.description} />
            <a className="text-link" href={requestPortfolioHref}>
              {professionals.hero.portfolioLink} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section className="firm-logos" aria-label="Firms we've worked with">
        <div className="site-container">
          <p className="eyebrow">Firms we&apos;ve worked with</p>
          <div className="firm-logo-grid">
            {professionals.firmLogos.map((firm) => (
              <div className="firm-logo-placeholder" key={firm.name} aria-label={`TODO: ${firm.name}`}>
                [TODO: Firm logo]
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="build-confidence" aria-labelledby="build-confidence-title">
        <div className="site-container">
          <div className="section-rule professionals-section-heading">
            <p className="eyebrow"><span className="eyebrow-mark" />Why professionals choose AAR</p>
            <h2 id="build-confidence-title">Build with confidence</h2>
          </div>

          <div className="professional-rows">
            <article className="professional-row professional-row-how">
              <figure className="professional-photo">
                <img
                  src={howWeWorkImage}
                  alt="Bright renovated living room with fireplace and custom interior details"
                  width="822"
                  height="630"
                  loading="lazy"
                />
              </figure>
              <div className="professional-copy">
                <h3>{howWeWork.title}</h3>
                <Paragraphs content={howWeWork.description} />
                <Link className="text-link" to="/contact#estimate">
                  {howWeWork.linkLabel} <MaskIcon src={arrowIcon} />
                </Link>
              </div>
            </article>

            <article className="professional-row professional-row-quality">
              <figure className="professional-photo">
                <img
                  src={higherStandardImage}
                  alt="Renovated home interior with brick fireplace, kitchen, and wood flooring"
                  width="734"
                  height="562"
                  loading="lazy"
                />
              </figure>
              <div className="professional-copy">
                <h3>{higherStandard.title}</h3>
                <Paragraphs content={higherStandard.description} />
                <a className="text-link" href="#portfolio">
                  {higherStandard.linkLabel} <MaskIcon src={arrowIcon} />
                </a>
              </div>
            </article>

            <article className="professional-row professional-row-portfolio" id="portfolio">
              <figure className="professional-photo professional-portfolio-cover">
                <img
                  src={portfolioCover}
                  alt="Placeholder cover for AAR Construction's selected projects portfolio"
                  width="1264"
                  height="928"
                  loading="lazy"
                />
              </figure>
              <div className="professional-copy">
                <h3>{portfolio.title}</h3>
                <Paragraphs content={portfolio.description} />
                <a className="text-link" href={requestPortfolioHref}>
                  {portfolio.linkLabel} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="professional-testimonials" aria-labelledby="professional-testimonials-title">
        <div className="site-container">
          <div className="section-rule">
            <p className="eyebrow"><span className="eyebrow-mark" />Testimonials</p>
            <h2 id="professional-testimonials-title">{professionals.testimonialsTitle}</h2>
          </div>
          <div className="testimonial-grid">
            {professionals.testimonials.map((testimonial) => (
              <article
                className={`testimonial-card${testimonial.placeholder ? " testimonial-placeholder" : ""}`}
                key={testimonial.firm}
              >
                {testimonial.placeholder && <span className="todo-badge">TODO</span>}
                <h3>{testimonial.firm}</h3>
                <blockquote>“{testimonial.quote}”</blockquote>
                <p className="eyebrow">{testimonial.byline}</p>
              </article>
            ))}
          </div>
          <a
            className="text-link google-reviews-link"
            href={professionals.googleReviewsSearch}
            target="_blank"
            rel="noreferrer"
            aria-label="TODO: replace this search link with AAR Construction's official Google Reviews URL"
          >
            Read what professionals say on Google <MaskIcon src={arrowIcon} />
          </a>
        </div>
      </section>

      <section className="professionals-cta">
        <div className="site-container">
          <p className="eyebrow"><span className="eyebrow-mark" />{professionals.cta.eyebrow}</p>
          <h2>{professionals.cta.title}</h2>
          <p>{professionals.cta.description}</p>
          <Link className="btn btn-primary professionals-estimate-button" to="/contact#estimate">
            {professionals.cta.buttonLabel}
            <span className="cta-button-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="professionals-question">
        <div className="site-container">
          <h2>{professionals.question.title}</h2>
          <p>{professionals.question.description}</p>
          <a className="text-link" href={SITE.email.href}>
            {professionals.question.linkLabel} <MaskIcon src={arrowIcon} />
          </a>
        </div>
      </section>
    </main>
  );
}
