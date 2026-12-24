import { useMemo, useRef, useState, type ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import Lightbox, { ImageSlide, isImageSlide, useLightboxState, type ImageSlideProps } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/captions.css";
import projectDetails from "@/data/project-details.json";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo as ContentPhoto } from "@/components/motion/Photo";
import { useReducedMotionPreference } from "@/lib/motion";

type Project = (typeof projectDetails)[number];
type Photo = Project["images"][number];

const images = import.meta.glob<string>(
  "/src/assets/images/project-details/*/*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

function photoSources(project: Project, photo: Photo) {
  const path = `/src/assets/images/project-details/${project.imageFolder}/${photo.file}`;
  const small = images[`${path}-sm.webp`];
  const large = images[`${path}-lg.webp`];
  const fallback = images[`${path}-lg.jpg`];
  const viewerWebp = photo.width > 1600 ? images[`${path}-1600.webp`] : large;
  const viewerJpg = photo.width > 1600 ? images[`${path}-1600.jpg`] : fallback;

  if (!small || !large || !fallback || !viewerWebp || !viewerJpg) {
    throw new Error(`Missing image formats for "${project.slug}" photo ${photo.file}`);
  }
  return { small, large, fallback, viewerWebp, viewerJpg };
}

export function ProjectPhoto({
  project,
  photo,
  sizes,
  className,
  thumbnail = false,
  eager = false,
  delay = 0,
  transitioning = false,
  transitionImage,
  index,
  onOpen,
}: {
  project: Project;
  photo: Photo;
  sizes: string;
  className: string;
  thumbnail?: boolean;
  eager?: boolean;
  delay?: number;
  transitioning?: boolean;
  transitionImage?: string;
  index?: number;
  onOpen?: (index: number, button: HTMLButtonElement) => void;
}) {
  const { small, large, fallback } = photoSources(project, photo);
  const picture = (
    <picture className={thumbnail ? className : undefined}>
      <source type="image/webp" srcSet={`${small} ${photo.smallWidth}w, ${large} ${photo.width}w`} sizes={sizes} />
      <ContentPhoto
        src={fallback}
        alt={thumbnail ? "" : photo.alt}
        width={photo.width}
        height={photo.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
  if (thumbnail) return picture;
  if (index === undefined || !onOpen) throw new Error(`Missing gallery action for "${project.slug}" photo ${photo.file}`);

  return (
    <ImageReveal
      className={className}
      delay={delay}
      onLoad={eager}
      scale={eager ? 1.06 : 1.08}
      duration={eager ? 1.6 : 1}
      immediate={transitioning}
      style={eager ? {
        viewTransitionName: `project-${project.slug}`,
        ...(transitionImage ? { backgroundImage: `url("${transitionImage}")`, backgroundSize: "cover", backgroundPosition: "center" } : {}),
      } : undefined}
    >
      <button
        type="button"
        className="project-detail-photo-button"
        data-no-button-motion
        aria-label={`Open photo ${index + 1} of ${project.images.length} full screen`}
        onClick={(event) => onOpen(index, event.currentTarget)}
      >
        {picture}
        {!eager && <span className="project-detail-photo-expand" aria-hidden="true"><Maximize2 size={16} /></span>}
      </button>
    </ImageReveal>
  );
}

function FallbackSlide({ fallback, slide, ...props }: ImageSlideProps & { fallback: string }) {
  const [useFallback, setUseFallback] = useState(false);
  const src = useFallback ? fallback : slide.src;
  return (
    <ImageSlide
      key={src}
      {...props}
      slide={{ ...slide, src }}
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
    />
  );
}

function GalleryCounter() {
  const { currentIndex, slides } = useLightboxState();
  return (
    <div className="project-lightbox-counter" aria-live="polite" aria-atomic="true">
      {String(currentIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
    </div>
  );
}

export function ProjectGallery({ project, transitioning, transitionImage, children }: {
  project: Project;
  transitioning: boolean;
  transitionImage?: string;
  children: ReactNode;
}) {
  const [index, setIndex] = useState(-1);
  const opener = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const { slides, fallbacks } = useMemo(() => {
    const fallbacks = new Map<string, string>();
    const slides = project.images.map((photo) => {
      const { viewerWebp, viewerJpg } = photoSources(project, photo);
      fallbacks.set(viewerWebp, viewerJpg);
      const width = Math.min(photo.width, 1600);
      return {
        src: viewerWebp,
        alt: photo.alt,
        description: `${project.title} · ${photo.alt}`,
        width,
        height: Math.round(photo.height * width / photo.width),
      };
    });
    return { slides, fallbacks };
  }, [project]);
  const mainPhoto = project.images[0];
  if (!mainPhoto) throw new Error(`Missing main image for "${project.slug}"`);
  const openPhoto = (photoIndex: number, button: HTMLButtonElement) => {
    opener.current = button;
    setIndex(photoIndex);
  };

  return (
    <>
      <ProjectPhoto project={project} photo={mainPhoto} index={0} onOpen={openPhoto} sizes="(max-width: 1239px) calc(100vw - 40px), 1200px" className="project-detail-main-photo" eager transitioning={transitioning} transitionImage={transitionImage} />
      {children}
      <section className="project-detail-gallery" aria-label="Project gallery">
        {project.galleryCaption && <p className="eyebrow project-detail-eyebrow"><span className="eyebrow-mark" />{project.galleryCaption}</p>}
        <div className="project-detail-gallery-grid">
          {project.images.slice(1).map((photo, photoIndex) => (
            <ProjectPhoto
              key={photo.file}
              project={project}
              photo={photo}
              index={photoIndex + 1}
              onOpen={openPhoto}
              className={`project-detail-gallery-photo project-detail-gallery-photo--${photoIndex + 2}`}
              delay={photoIndex < 2 ? photoIndex * 0.1 : photoIndex === 2 ? 0 : ((photoIndex - 3) % 3) * 0.1}
              sizes={photoIndex === 2
                ? "(max-width: 1239px) calc(100vw - 40px), 1200px"
                : photoIndex < 2
                  ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1239px) calc((100vw - 56px) / 2), 592px"
                  : "(max-width: 767px) calc(100vw - 40px), (max-width: 1239px) calc((100vw - 72px) / 3), 389px"}
            />
          ))}
        </div>
      </section>
      <Lightbox
        className="project-lightbox"
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Zoom, Counter, Captions]}
        controller={{ closeOnBackdropClick: true, closeOnPullDown: true }}
        counter={{ container: { style: { display: "none" } } }}
        animation={reducedMotion ? { fade: 0, swipe: 0, navigation: 0, zoom: 0 } : undefined}
        on={{ exited: () => opener.current?.focus() }}
        render={{
          controls: () => <GalleryCounter />,
          slide: ({ slide, offset, rect }) => {
            if (!isImageSlide(slide)) return null;
            const fallback = fallbacks.get(slide.src);
            if (!fallback) throw new Error(`Missing JPEG fallback for "${slide.src}"`);
            return <FallbackSlide key={slide.src} slide={slide} fallback={fallback} offset={offset} rect={rect} />;
          },
        }}
      />
    </>
  );
}
