import { useState } from "react";
import { FadeCarousel } from "@/components/FadeCarousel";
import projectDetails from "@/data/project-details.json";
import { Photo } from "@/components/motion/Photo";
import whitePlainsSmall from "@/assets/images/com-01-white-plains-investment-700.webp";
import whitePlainsLarge from "@/assets/images/com-01-white-plains-investment.webp";
import whitePlainsJpg from "@/assets/images/com-01-white-plains-investment.jpg";

const slides = projectDetails.filter((project) => project.category === "commercial");

const imageFiles = import.meta.glob<string>(
  "/src/assets/images/project-details/*/1-*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

/** The White Plains slide shows the crew at work. Its project page still leads with the finished house. */
const slidePhotos: Record<string, { small: string; large: string; fallback: string; alt: string; width: number; height: number; smallWidth: number }> = {
  "white-plains-ground-up-modular": {
    small: whitePlainsSmall,
    large: whitePlainsLarge,
    fallback: whitePlainsJpg,
    alt: "AAR crew framing the front porch of a new home in White Plains",
    width: 1600,
    height: 1200,
    smallWidth: 700,
  },
};

function ProjectPhoto({
  project,
  active,
}: {
  project: (typeof projectDetails)[number];
  active: boolean;
}) {
  const override = slidePhotos[project.slug];
  const photo = override ?? project.images.find((image) => image.file === "1");
  if (!photo) throw new Error(`Missing main image for "${project.slug}"`);

  const path = `/src/assets/images/project-details/${project.imageFolder}/1`;
  const small = override?.small ?? imageFiles[`${path}-sm.webp`];
  const large = override?.large ?? imageFiles[`${path}-lg.webp`];
  const fallback = override?.fallback ?? imageFiles[`${path}-lg.jpg`];
  if (!small || !large || !fallback) {
    throw new Error(`Missing image formats for "${project.slug}" photo 1`);
  }

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${small} ${photo.smallWidth}w, ${large} ${photo.width}w`}
        sizes="(max-width: 767px) 100vw, 1200px"
      />
      <Photo
        src={fallback}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={active ? "eager" : "lazy"}
        fetchPriority={active ? "high" : undefined}
        draggable={false}
      />
    </picture>
  );
}

const slideItems = slides.map((slide, index) => (
  <div
    className="commercial-slide"
    role="group"
    aria-roledescription="slide"
    aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
    key={slide.slug}
  >
    <ProjectPhoto project={slide} active={index === 0} />
  </div>
));

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];
  if (!activeSlide) throw new Error(`Commercial slide index is out of range: ${activeIndex}`);

  return (
    <div className="commercial-carousel">
      <FadeCarousel
        label="Commercial projects"
        className="commercial-carousel-stage"
        items={slideItems}
        index={activeIndex}
        scale
        onChange={setActiveIndex}
        previousLabel="Previous project"
        nextLabel="Next project"
        previousClassName="carousel-arrow carousel-arrow--previous"
        nextClassName="carousel-arrow carousel-arrow--next"
      />
      <div className="commercial-carousel-caption">
        <div>
          <h3>{activeSlide.title}</h3>
          <p className="eyebrow">{activeSlide.subtitle}</p>
        </div>
        <p className="eyebrow commercial-carousel-counter" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
