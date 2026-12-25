import professionals from "@/data/professionals.json";
import { testimonials } from "@/data/testimonials";
import { GoogleReviewCard } from "@/components/GoogleReviewCard";
import { FirmLogos } from "@/components/FirmLogos";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { LineHeading } from "@/components/motion/LineHeading";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { LineDraw } from "@/components/motion/LineDraw";
import { Photo } from "@/components/motion/Photo";
import { sameReviewer, useLiveReviews } from "@/lib/featurableReviews";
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
  return <>{paragraphs.map((paragraph) => <Reveal as="p" key={paragraph}>{paragraph}</Reveal>)}</>;
}

export function ProfessionalsPage() {
  const live = useLiveReviews();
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
            <LineHeading className="display-title">{professionals.hero.title}</LineHeading>
          </div>
          <div className="professionals-hero-copy">
            <Paragraphs content={professionals.hero.description} />
            <a className="text-link" href={requestPortfolioHref}>
              {professionals.hero.portfolioLink} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <FirmLogos />

      <section className="build-confidence" aria-labelledby="build-confidence-title">
        <div className="site-container">
          <div className="professionals-section-heading">
            <h2 id="build-confidence-title">Build with confidence</h2>
          </div>

          <div className="professional-rows">
            <article className="professional-row professional-row-how">
              <figure className="professional-photo">
                <ImageReveal className="image-reveal-fill">
                  <picture>
                    <source srcSet={howWeWorkImage} type="image/webp" />
                    <Photo
                      src={howWeWorkFallback}
                      alt="AAR crew framing a new opening during a renovation in Sleepy Hollow, New York"
                      width="765"
                      height="586"
                      loading="lazy"
                    />
                  </picture>
                </ImageReveal>
              </figure>
              <RevealGroup className="professional-copy">
                <Reveal as="h3">{howWeWork.title}</Reveal>
                <Paragraphs content={howWeWork.description} />
                <Reveal><Link className="text-link" to="/contact#estimate">
                  {howWeWork.linkLabel} <MaskIcon src={arrowIcon} />
                </Link></Reveal>
              </RevealGroup>
            </article>

            <article className="professional-row professional-row-quality">
              <figure className="professional-photo">
                <ImageReveal className="image-reveal-fill">
                <Photo
                  src={higherStandardImage}
                  alt="Renovated home interior with brick fireplace, kitchen, and wood flooring"
                  width="734"
                  height="562"
                  loading="lazy"
                />
                </ImageReveal>
              </figure>
              <RevealGroup className="professional-copy">
                <Reveal as="h3">{higherStandard.title}</Reveal>
                <Paragraphs content={higherStandard.description} />
                <Reveal><a className="text-link" href="#portfolio">
                  {higherStandard.linkLabel} <MaskIcon src={arrowIcon} />
                </a></Reveal>
              </RevealGroup>
            </article>

            <article className="professional-row professional-row-portfolio" id="portfolio">
              <figure className="professional-photo professional-portfolio-cover">
                <ImageReveal className="image-reveal-fill">
                <Photo
                  src={portfolioCover}
                  alt="Placeholder cover for AAR Construction's selected projects portfolio"
                  width="1264"
                  height="928"
                  loading="lazy"
                />
                </ImageReveal>
              </figure>
              <RevealGroup className="professional-copy">
                <Reveal as="h3">{portfolio.title}</Reveal>
                <Paragraphs content={portfolio.description} />
                <Reveal><a className="text-link" href={requestPortfolioHref}>
                  {portfolio.linkLabel} <span aria-hidden="true">↓</span>
                </a></Reveal>
              </RevealGroup>
            </article>
          </div>
        </div>
      </section>

      <section className="professional-testimonials" aria-labelledby="professional-testimonials-title">
        <div className="site-container">
          <div className="section-rule section-rule--draw">
            <LineDraw className="section-rule__line" />
            <p className="eyebrow"><span className="eyebrow-mark" />Testimonials</p>
            <h2 id="professional-testimonials-title">{professionals.testimonialsTitle}</h2>
          </div>
          <ReviewCarousel>
            {testimonials.map((testimonial) => {
              const match = live?.reviews.find((review) => sameReviewer(testimonial.reviewer, review.name));
              return (
                <GoogleReviewCard
                  key={testimonial.firm}
                  name={testimonial.reviewer}
                  detail={testimonial.firm}
                  photo={match?.photo}
                  rating={5}
                  source="Google review"
                  text={testimonial.quote ?? "Rated AAR five stars on Google."}
                />
              );
            })}
          </ReviewCarousel>
          <a
            className="text-link google-reviews-link"
            href={professionals.googleReviewsSearch}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read what professionals say on Google <MaskIcon src={arrowIcon} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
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

      <section className="professionals-cta">
        <div className="site-container">
          <p className="eyebrow"><span className="eyebrow-mark" />{professionals.cta.eyebrow}</p>
          <Reveal as="h2">{professionals.cta.title}</Reveal>
          <p>{professionals.cta.description}</p>
          <Reveal delay={0.1}><Link className="btn btn-primary professionals-estimate-button" to="/contact#estimate">
            {professionals.cta.buttonLabel}
            <span className="cta-button-arrow" aria-hidden="true">→</span>
          </Link></Reveal>
        </div>
      </section>
    </main>
  );
}
