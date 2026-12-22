import professionals from "@/data/professionals.json";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { SITE } from "@/config/site";
import { Link } from "react-router-dom";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import downloadIcon from "@/assets/icons/file-download.svg";
import howWeWorkImage from "@/assets/images/pro-how-we-work.webp";
import howWeWorkFallback from "@/assets/images/pro-how-we-work.jpg";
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

function TestimonialCard({ firm, quote, reviewer }: Testimonial) {
  return (
    <figure className="testimonial-card">
      <div className="testimonial-card-top">
        <div className="testimonial-card-rating">
          <span className="testimonial-card-mark" aria-hidden="true" />
          <span className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((star) => (
              <svg key={star} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="currentColor" d="m12 2 3.09 6.26 6.91 1-5 4.88 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.26l6.91-1L12 2Z" />
              </svg>
            ))}
          </span>
        </div>
        <blockquote>{quote ? `“${quote}”` : "Rated AAR five stars on Google."}</blockquote>
      </div>
      <figcaption>
        <h3>{firm}</h3>
        <p className="eyebrow">{reviewer}</p>
      </figcaption>
    </figure>
  );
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

      <section className="professional-testimonials" id="firms" aria-labelledby="professional-testimonials-title">
        <div className="site-container">
          <div className="section-rule">
            <p className="eyebrow"><span className="eyebrow-mark" />Testimonials</p>
            <h2 id="professional-testimonials-title">{professionals.testimonialsTitle}</h2>
          </div>
          <ul className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <li key={testimonial.firm}>
                <TestimonialCard {...testimonial} />
              </li>
            ))}
          </ul>
          <a
            className="text-link google-reviews-link"
            href={professionals.googleReviewsSearch}
            target="_blank"
            rel="noreferrer"
            aria-label="Read what professionals say on Google (opens in a new tab)"
          >
            Read what professionals say on Google <MaskIcon src={arrowIcon} />
          </a>
        </div>
      </section>

      <section className="build-confidence" aria-labelledby="build-confidence-title">
        <div className="site-container">
          <div className="professionals-section-heading">
            <h2 id="build-confidence-title">Build with confidence</h2>
          </div>

          <div className="professional-rows">
            <article className="professional-row professional-row-how">
              <figure className="professional-photo">
                <picture>
                  <source srcSet={howWeWorkImage} type="image/webp" />
                  <img
                    src={howWeWorkFallback}
                    alt="AAR crew framing a new opening during a renovation in Sleepy Hollow, New York"
                    width="765"
                    height="586"
                    loading="lazy"
                  />
                </picture>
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
