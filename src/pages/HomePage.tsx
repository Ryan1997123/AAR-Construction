import { useState } from "react";
import site from "@/data/site.json";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import featured700 from "@/assets/images/home-featured-tuckahoe-kitchen-700.webp";
import featured1200 from "@/assets/images/home-featured-tuckahoe-kitchen-1200.webp";
import featured2400 from "@/assets/images/home-featured-tuckahoe-kitchen-2400.webp";
import intro700 from "@/assets/images/home-intro-white-plains-700.webp";
import intro1200 from "@/assets/images/home-intro-white-plains-1200.webp";
import nycMapPng from "@/assets/maps/map-new-york-city.png";
import nycMapSvg from "@/assets/maps/map-new-york-city.svg";
import westchesterMapPng from "@/assets/maps/map-westchester.png";
import westchesterMapSvg from "@/assets/maps/map-westchester.svg";
import yonkersMapPng from "@/assets/maps/map-yonkers.png";
import yonkersMapSvg from "@/assets/maps/map-yonkers.svg";
import yonkersLines from "@/assets/maps/map-yonkers-tract-lines.svg";

const areaMaps = [
  { desktop: nycMapPng, mobile: nycMapSvg },
  { desktop: westchesterMapPng, mobile: westchesterMapSvg },
  { desktop: yonkersMapPng, mobile: yonkersMapSvg, overlay: yonkersLines },
];

function ArrowIcon() {
  return <img className="arrow-icon" src={arrowIcon} alt="" aria-hidden="true" />;
}

export function HomePage() {
  const [activeAreaIndex, setActiveAreaIndex] = useState(0);
  const activeArea = site.areas[activeAreaIndex];
  const activeMap = areaMaps[activeAreaIndex];

  if (!activeArea || !activeMap) {
    throw new Error("The selected service area does not exist");
  }

  const changeArea = (direction: -1 | 1) => {
    setActiveAreaIndex((index) => (index + direction + site.areas.length) % site.areas.length);
  };

  return (
    <main id="main-content">
      <section className="hero" id="home">
        <div className="site-container hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-mark" />{site.hero.eyebrow}</p>
          <h1 className="hero-title">{site.hero.title}</h1>
          <p className="hero-description">{site.hero.description}</p>
        </div>
      </section>

      <section className="featured-project site-container" id="featured-project">
        <picture className="featured-image">
          <source
            type="image/webp"
            srcSet={`${featured700} 700w, ${featured1200} 1200w, ${featured2400} 2400w`}
            sizes="(max-width: 767px) calc(100vw - 40px), min(1200px, calc(100vw - 240px))"
          />
          <img
            src={featured1200}
            alt={site.featuredProject.imageAlt}
            width="1200"
            height="704"
            fetchPriority="high"
          />
        </picture>
        <div className="featured-caption">
          <div>
            <h2>{site.featuredProject.title}</h2>
            <p className="eyebrow">{site.featuredProject.category}</p>
          </div>
          <a className="text-link" href={site.featuredProject.href}>
            View project <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="about-section site-container" id="about">
        <div className="about-copy">
          <p className="eyebrow section-eyebrow"><span className="eyebrow-mark" />About AAR</p>
          {site.about.lead.map((paragraph) => (
            <p className="about-lead" key={paragraph}>{paragraph}</p>
          ))}
          {site.about.description.map((paragraph) => (
            <p className="about-description" key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <figure className="about-photo">
          <picture>
            <source
              type="image/webp"
              srcSet={`${intro700} 700w, ${intro1200} 1200w`}
              sizes="(max-width: 767px) calc(100vw - 40px), 576px"
            />
            <img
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
            <div className="section-rule">
              <p className="eyebrow"><span className="eyebrow-mark" />{site.areasIntro.eyebrow}</p>
              <h2>{site.areasIntro.title}</h2>
              <p>{site.areasIntro.description}</p>
              <a className="text-link" href="#about">
                {site.areasIntro.linkLabel} <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="areas-heading">
            <h2>Areas of Service</h2>
          </div>
          <div className="area-map-frame">
            <div className="area-map">
              <picture>
                <source media="(max-width: 767px)" srcSet={activeMap.mobile} />
                <img src={activeMap.desktop} alt={`${activeArea.name} service area map`} loading="lazy" />
              </picture>
              {activeMap.overlay && (
                <img className="area-map-overlay" src={activeMap.overlay} alt="" aria-hidden="true" />
              )}
            </div>
            <button
              className="area-control area-control-previous"
              type="button"
              aria-label="Previous service area"
              onClick={() => changeArea(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              className="area-control area-control-next"
              type="button"
              aria-label="Next service area"
              onClick={() => changeArea(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="area-caption">
            <div>
              <h3>{activeArea.name}</h3>
              {Array.isArray(activeArea.description)
                ? activeArea.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                : <p>{activeArea.description}</p>}
            </div>
            <p className="eyebrow area-counter">
              0{activeAreaIndex + 1} / 03 <span>·</span> NYC <span>·</span> Westchester <span>·</span> Yonkers
            </p>
          </div>
          <div className="area-progress" aria-label="Select service area">
            {site.areas.map((area, index) => (
              <button
                type="button"
                key={area.shortName}
                className={index === activeAreaIndex ? "is-active" : ""}
                aria-label={`Show ${area.name}`}
                aria-current={index === activeAreaIndex ? "true" : undefined}
                onClick={() => setActiveAreaIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
