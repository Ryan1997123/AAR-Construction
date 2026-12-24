import { useState, type CSSProperties } from "react";
import { Link, Navigate, useParams, useViewTransitionState } from "react-router-dom";
import { SITE } from "@/config/site";
import projectDetails from "@/data/project-details.json";
import projectCards from "@/data/projects.json";
import { getProjectImages } from "@/lib/projectImages";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { CountUp } from "@/components/motion/CountUp";
import { Photo as ContentPhoto } from "@/components/motion/Photo";
import { LineDraw } from "@/components/motion/LineDraw";

type Project = (typeof projectDetails)[number];
type Photo = Project["images"][number];

const images = import.meta.glob<string>(
  "/src/assets/images/project-details/*/*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

function ProjectPhoto({
  project,
  photo,
  sizes,
  className,
  thumbnail = false,
  eager = false,
  delay = 0,
  transitioning = false,
  transitionImage,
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
}) {
  const path = `/src/assets/images/project-details/${project.imageFolder}/${photo.file}`;
  const small = images[`${path}-sm.webp`];
  const large = images[`${path}-lg.webp`];
  const fallback = images[`${path}-lg.jpg`];

  if (!small || !large || !fallback) {
    throw new Error(`Missing image formats for "${project.slug}" photo ${photo.file}`);
  }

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
  return thumbnail ? picture : (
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
      {picture}
    </ImageReveal>
  );
}

function ProjectLink({ slug, direction }: { slug: string; direction: "previous" | "next" }) {
  const project = projectDetails.find((item) => item.slug === slug);
  if (!project || !project.images[0]) {
    throw new Error(`Missing ${direction} project or image for "${slug}"`);
  }

  return (
    <Link className={`project-detail-nav-link project-detail-nav-link--${direction}`} to={`/portfolio/${slug}`}>
      <ProjectPhoto project={project} photo={project.images[0]} sizes="(max-width: 767px) 96px, 160px" className="project-detail-nav-photo" thumbnail />
      <span className="project-detail-nav-copy">
        <span className="eyebrow">{direction === "previous" ? "← Previous project" : "Next project →"}</span>
        <span className="project-detail-nav-title">{project.title}</span>
      </span>
    </Link>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const isViewTransitioning = useViewTransitionState(`/portfolio/${slug ?? ""}`);
  const [enteredWithViewTransition] = useState(isViewTransitioning);
  const project = projectDetails.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/portfolio" replace />;
  const mainPhoto = project.images[0];
  if (!mainPhoto) throw new Error(`Missing main image for "${project.slug}"`);
  const commercial = project.category === "commercial";
  const projectCard = projectCards.find((item) => item.slug === project.slug);
  if (!projectCard) throw new Error(`Missing card for project "${project.slug}"`);
  const stats = project.stats?.filter((stat) => stat.label && stat.value) ?? [];
  const statsStyle: CSSProperties & { "--stat-count": number } = { "--stat-count": stats.length };

  return (
    <main id="main-content" className="project-detail">
      <section className="project-detail-title-band">
        <div className="container-site">
          <p className="eyebrow project-detail-eyebrow"><span className="eyebrow-mark" />Portfolio / {commercial ? "Commercial" : "Residential"}</p>
          <div className="project-detail-title-row">
            <Reveal as="h1">{project.title}</Reveal>
            {project.subtitle && <p className="project-detail-subtitle">{project.subtitle}</p>}
          </div>
        </div>
      </section>

      <div className="container-site">
        <ProjectPhoto project={project} photo={mainPhoto} sizes="(max-width: 1239px) calc(100vw - 40px), 1200px" className="project-detail-main-photo" eager transitioning={isViewTransitioning} transitionImage={enteredWithViewTransition ? getProjectImages(projectCard).webp : undefined} />

        {stats.length > 0 && (
          <div className="project-detail-stats" style={statsStyle}>
            {stats.map((stat) => (
              <div className="project-detail-stat" key={stat.label}>
                <p className="eyebrow">{stat.label}</p>
                <p className="project-detail-stat-value"><CountUp value={stat.value} /></p>
              </div>
            ))}
          </div>
        )}

        <section className="project-detail-story">
          <div className="project-detail-story-copy">
            <p className="eyebrow project-detail-eyebrow"><span className="eyebrow-mark" />The project</p>
            {project.story.filter(Boolean).map((paragraph, index) => <Reveal as="p" delay={index * 0.1} key={paragraph}>{paragraph}</Reveal>)}
          </div>
          <dl className="project-detail-specs">
            {project.specs.filter((spec) => spec.label && spec.value).map((spec, index) => (
              <Reveal className="project-detail-spec" delay={index * 0.08} key={spec.label}>
                <dt className="eyebrow">{spec.label}</dt>
                <dd>{spec.value}</dd>
                <LineDraw className="project-detail-spec__line" />
              </Reveal>
            ))}
            {project.year && (
              <Reveal className="project-detail-spec">
                <dt className="eyebrow">Year</dt>
                <dd>{project.year}</dd>
                <LineDraw className="project-detail-spec__line" />
              </Reveal>
            )}
          </dl>
        </section>

        <section className="project-detail-gallery" aria-label="Project gallery">
          {project.galleryCaption && <p className="eyebrow project-detail-eyebrow"><span className="eyebrow-mark" />{project.galleryCaption}</p>}
          <div className="project-detail-gallery-grid">
            {project.images.slice(1).map((photo, index) => (
              <ProjectPhoto
                key={photo.file}
                project={project}
                photo={photo}
                className={`project-detail-gallery-photo project-detail-gallery-photo--${index + 2}`}
                delay={index < 2 ? index * 0.1 : index === 2 ? 0 : ((index - 3) % 3) * 0.1}
                sizes={index === 2
                  ? "(max-width: 1239px) calc(100vw - 40px), 1200px"
                  : index < 2
                    ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1239px) calc((100vw - 56px) / 2), 592px"
                    : "(max-width: 767px) calc(100vw - 40px), (max-width: 1239px) calc((100vw - 72px) / 3), 389px"}
              />
            ))}
          </div>
        </section>

        <nav className="project-detail-nav" aria-label="More projects">
          <ProjectLink slug={project.previousSlug} direction="previous" />
          <ProjectLink slug={project.nextSlug} direction="next" />
        </nav>
      </div>

      <section className="project-detail-cta">
        <div className="container-site project-detail-cta-inner">
          <div>
            <Reveal as="h2">{commercial ? "Planning a Commercial Project?" : "Ready to Start Your Project?"}</Reveal>
            <p>Tell us more and someone from our team will get back to you shortly.</p>
          </div>
          <div className="project-detail-cta-actions">
            <Reveal delay={0.1}><Link className="btn btn-primary" to="/contact#estimate">Request an Estimate <span aria-hidden="true">→</span></Link></Reveal>
            <p className="eyebrow">Or call us today: <a href={SITE.phone.href}>{SITE.phone.display}</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
