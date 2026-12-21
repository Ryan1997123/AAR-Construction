import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Photo = {
  name: string;
  mobileName?: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectSlide = {
  title: string;
  meta: string;
  layout: "single-contain" | "senior-center" | "school" | "office";
  photos: Photo[];
};

const slides: ProjectSlide[] = [
  {
    title: "White Plains, New York",
    meta: "Single Family Home Investment Property",
    layout: "single-contain",
    photos: [
      {
        name: "com-01-white-plains-investment",
        alt: "White Plains single family investment property under construction",
        width: 1200,
        height: 700,
      },
    ],
  },
  {
    title: "Riverdale, New York",
    meta: "Senior Service Center Patio Roof",
    layout: "senior-center",
    photos: [
      {
        name: "com-02-riverdale-senior-a",
        alt: "Riverdale senior service center patio roof construction",
        width: 389,
        height: 260,
      },
      {
        name: "com-02-riverdale-senior-b",
        alt: "Patio roof framing at the Riverdale senior service center",
        width: 389,
        height: 260,
      },
      {
        name: "com-02-riverdale-senior-c",
        alt: "Completed patio roof at the Riverdale senior service center",
        width: 389,
        height: 260,
      },
    ],
  },
  {
    title: "Riverdale, New York",
    meta: "Elementary School General Remodeling",
    layout: "school",
    photos: [
      {
        name: "com-03-riverdale-school-a",
        mobileName: "com-03-riverdale-school-a-mobile",
        alt: "Riverdale elementary school remodeling project",
        width: 389,
        height: 480,
      },
      {
        name: "com-03-riverdale-school-b",
        mobileName: "com-03-riverdale-school-b-mobile",
        alt: "Renovation work inside a Riverdale elementary school",
        width: 389,
        height: 480,
      },
      {
        name: "com-03-riverdale-school-c",
        mobileName: "com-03-riverdale-school-c-mobile",
        alt: "Finished interior space at a Riverdale elementary school",
        width: 389,
        height: 480,
      },
    ],
  },
  {
    title: "Bronxville, New York",
    meta: "Office Workspace",
    layout: "office",
    photos: [
      {
        name: "com-04-bronxville-office",
        mobileName: "com-04-bronxville-office-mobile",
        alt: "Office workspace in Bronxville, New York",
        width: 1200,
        height: 400,
      },
    ],
  },
];

const imageFiles = import.meta.glob<string>(
  "/src/assets/images/com-*.*",
  { eager: true, query: "?url", import: "default" },
);

function imageUrl(name: string, extension: "jpg" | "webp") {
  const url = imageFiles[`/src/assets/images/${name}.${extension}`];
  if (!url) {
    throw new Error(`Missing commercial carousel image: ${name}.${extension}`);
  }
  return url;
}

function ProjectPhoto({
  photo,
  active,
  loaded,
}: {
  photo: Photo;
  active: boolean;
  loaded: boolean;
}) {
  return (
    <figure className="commercial-slide__photo">
      {loaded && (
        <picture>
          {photo.mobileName && (
            <>
              <source
                media="(max-width: 767px)"
                srcSet={imageUrl(photo.mobileName, "webp")}
                type="image/webp"
              />
              <source media="(max-width: 767px)" srcSet={imageUrl(photo.mobileName, "jpg")} />
            </>
          )}
          <source srcSet={imageUrl(photo.name, "webp")} type="image/webp" />
          <img
            src={imageUrl(photo.name, "jpg")}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading={active ? "eager" : "lazy"}
          />
        </picture>
      )}
    </figure>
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
      <div className="commercial-carousel-stage" data-active-slide={activeIndex + 1}>
        {slides.map((slide, index) => {
          const active = index === activeIndex;
          const loaded = loadedSlides.has(index);

          return (
            <div
              className={`commercial-slide commercial-slide--${slide.layout}${active ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!active}
              key={slide.title + slide.meta}
            >
              <div className="commercial-slide__content">
                <div className="commercial-slide__photos">
                  {slide.photos.map((photo) => (
                    <ProjectPhoto
                      photo={photo}
                      active={active}
                      loaded={loaded}
                      key={photo.name}
                    />
                  ))}
                </div>
              </div>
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
          <p className="eyebrow">{activeSlide.meta}</p>
        </div>
        <p className="eyebrow commercial-carousel-counter" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
