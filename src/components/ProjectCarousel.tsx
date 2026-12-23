import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import projectDetails from "@/data/project-details.json";

const slides = projectDetails.filter((project) => project.category === "commercial");

const imageFiles = import.meta.glob<string>(
  "/src/assets/images/project-details/*/1-*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

function ProjectPhoto({
  project,
  active,
}: {
  project: (typeof projectDetails)[number];
  active: boolean;
}) {
  const photo = project.images.find((image) => image.file === "1");
  if (!photo) throw new Error(`Missing main image for "${project.slug}"`);

  const path = `/src/assets/images/project-details/${project.imageFolder}/1`;
  const small = imageFiles[`${path}-sm.webp`];
  const large = imageFiles[`${path}-lg.webp`];
  const fallback = imageFiles[`${path}-lg.jpg`];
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
      <img
        src={fallback}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={active ? "eager" : "lazy"}
        draggable={false}
      />
    </picture>
  );
}

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]));
  const pointerStartX = useRef<number | null>(null);

  const goTo = (index: number) => {
    const nextIndex = (index + slides.length) % slides.length;
    setLoadedSlides((loaded) => new Set(loaded).add(nextIndex));
    setActiveIndex(nextIndex);
  };

  const goPrevious = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);
  const activeSlide = slides[activeIndex];
  if (!activeSlide) throw new Error(`Commercial slide index is out of range: ${activeIndex}`);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button")) return;
    pointerStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const startX = pointerStartX.current;
    pointerStartX.current = null;
    if (startX === null) return;

    const distance = event.clientX - startX;
    if (distance <= -40) goNext();
    if (distance >= 40) goPrevious();
  };

  return (
    <div
      className="commercial-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Commercial projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartX.current = null; }}
    >
      <div className="commercial-carousel-stage">
        {slides.map((slide, index) => {
          const active = index === activeIndex;
          const loaded = loadedSlides.has(index);

          return (
            <div
              className={`commercial-slide${active ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!active}
              key={slide.slug}
            >
              {loaded && <ProjectPhoto project={slide} active={active} />}
            </div>
          );
        })}
        <button className="carousel-arrow carousel-arrow--previous" type="button" aria-label="Previous project" onClick={goPrevious}>
          ←
        </button>
        <button className="carousel-arrow carousel-arrow--next" type="button" aria-label="Next project" onClick={goNext}>
          →
        </button>
      </div>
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
