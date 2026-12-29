import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FadeCarousel } from "@/components/FadeCarousel";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { LineDraw } from "@/components/motion/LineDraw";
import { Photo } from "@/components/motion/Photo";
import { LineHeading } from "@/components/motion/LineHeading";
import { Parallax } from "@/components/motion/Parallax";
import { motion } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";
import site from "@/data/site.json";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import featured700 from "@/assets/images/home-featured-tuckahoe-kitchen-700.webp";
import featured1200 from "@/assets/images/home-featured-tuckahoe-kitchen-1200.webp";
import featured2400 from "@/assets/images/home-featured-tuckahoe-kitchen-2400.webp";
import intro700 from "@/assets/images/home-intro-white-plains-700.webp";
import intro1200 from "@/assets/images/home-intro-white-plains-1200.webp";
import nycMapPng from "@/assets/maps/map-new-york-city.png";
import westchesterMapPng from "@/assets/maps/map-westchester.png";
import westchesterMapSvg from "@/assets/maps/map-westchester.svg";
import yonkersMapPng from "@/assets/maps/map-yonkers.png";
import yonkersMapSvg from "@/assets/maps/map-yonkers.svg";
import yonkersLines from "@/assets/maps/map-yonkers-tract-lines.svg";

const areaMaps = [
  { desktop: nycMapPng, mobile: nycMapPng },
  { desktop: westchesterMapPng, mobile: westchesterMapSvg },
  { desktop: yonkersMapPng, mobile: yonkersMapSvg, overlay: yonkersLines },
];

const areaItems = site.areas.map((area, index) => {
  const map = areaMaps[index];
  if (!map) throw new Error(`Missing map for "${area.name}"`);

  return (
    <div className="area-map" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${site.areas.length}: ${area.name}`} key={area.shortName}>
      <picture>
        <source media="(max-width: 767px)" srcSet={map.mobile} />
        <img src={map.desktop} alt={`${area.name} service area map`} loading="lazy" draggable={false} />
      </picture>
      {map.overlay && (
        <img className="area-map-overlay" src={map.overlay} alt="" aria-hidden="true" draggable={false} />
      )}
    </div>
  );
});

function ArrowIcon() {
  return <img className="arrow-icon" src={arrowIcon} alt="" aria-hidden="true" />;
}

export function HomePage() {
  const [activeAreaIndex, setActiveAreaIndex] = useState(0);
  const featuredRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const activeArea = site.areas[activeAreaIndex];
  if (!activeArea) {
    throw new Error("The selected service area does not exist");
  }

  return (
    <main id="main-content">
      <section className="hero" id="home">
        <div className="site-container hero-content">
          <motion.p className="eyebrow hero-eyebrow" initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.6, ease: EASE }}><span aria-hidden="true" className="eyebrow-mark" />{site.hero.eyebrow}</motion.p>
          <LineHeading className="hero-title display-title" delay={0.15}>{site.hero.title}</LineHeading>
        </div>
      </section>

      <section className="featured-project site-container" id="featured-project" ref={featuredRef}>
        <ImageReveal className="featured-image">
          <Parallax target={featuredRef} distance={40}>
          <picture>
            <source
              type="image/webp"
              srcSet={`${featured700} 700w, ${featured1200} 1200w, ${featured2400} 2400w`}
              sizes="(max-width: 767px) calc(100vw - 40px), min(1200px, calc(100vw - 240px))"
            />
            <Photo
              src={featured1200}
              alt={site.featuredProject.imageAlt}
              width="1200"
              height="704"
              fetchPriority="high"
            />
          </picture>
          </Parallax>
        </ImageReveal>
        <div className="featured-caption">
          <div>
            <h2>{site.featuredProject.title}</h2>
            <p className="eyebrow">{site.featuredProject.category}</p>
          </div>
          <Link className="text-link" to="/portfolio/tuckahoe-single-family-gut-renovation">
            View project <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* data-nosnippet keeps Google from using this text as the search description. */}
      <section className="about-section site-container" id="about" data-nosnippet>
        <RevealGroup className="about-copy" stagger={0.1}>
          <p className="eyebrow section-eyebrow"><span className="eyebrow-mark" />About AAR</p>
          <Reveal as="p" className="about-lead">{site.about.lead.slice(0, 2).join(" ")}</Reveal>
          {site.about.lead.slice(2).map((paragraph) => (
            <Reveal as="p" className="about-lead" key={paragraph}>{paragraph}</Reveal>
          ))}
          {site.about.description.map((paragraph) => (
            <Reveal as="p" className="about-description" key={paragraph}>{paragraph}</Reveal>
          ))}
        </RevealGroup>
        <figure className="about-photo">
          <picture>
            <source
              type="image/webp"
              srcSet={`${intro700} 700w, ${intro1200} 1200w`}
              sizes="(max-width: 767px) calc(100vw - 40px), 576px"
            />
            <Photo
              src={intro1200}
              alt={site.about.imageAlt}
              width="576"
              height="324"
              loading="lazy"
            />
          </picture>
          <figcaption>{site.about.imageCaption}</figcaption>
        </figure>
      </section>

      <section className="service-areas">
        <div className="site-container">
          <div className="contact-promise">
            <div className="section-rule section-rule--draw">
              <LineDraw className="section-rule__line" />
              <p className="eyebrow"><span className="eyebrow-mark" />{site.areasIntro.eyebrow}</p>
              <Reveal as="h2">{site.areasIntro.title}</Reveal>
              <Reveal as="p" delay={0.1}>{site.areasIntro.description}</Reveal>
              <a className="text-link" href="#about">
                {site.areasIntro.linkLabel} <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="areas-heading">
            <h2>Areas of Service</h2>
          </div>
          <FadeCarousel
            label="Service areas"
            className="area-map-frame"
            items={areaItems}
            index={activeAreaIndex}
            onChange={setActiveAreaIndex}
            previousLabel="Previous service area"
            nextLabel="Next service area"
            previousClassName="area-control area-control-previous"
            nextClassName="area-control area-control-next"
          />
          <div className="area-caption">
            <motion.div key={activeAreaIndex} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.15 }}>
              <h3>{activeArea.name}</h3>
              {Array.isArray(activeArea.description)
                ? activeArea.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                : <p>{activeArea.description}</p>}
            </motion.div>
            <p className="eyebrow area-counter" aria-live="polite">
              0{activeAreaIndex + 1} / 03 <span>·</span> NYC <span>·</span> Westchester <span>·</span> Yonkers
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
