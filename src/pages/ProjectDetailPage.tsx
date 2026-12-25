import { useState, type CSSProperties } from "react";
import { Link, Navigate, useParams, useViewTransitionState } from "react-router-dom";
import { SITE } from "@/config/site";
import projectDetails from "@/data/project-details.json";
import projectCards from "@/data/projects.json";
import { getProjectImages } from "@/lib/projectImages";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { LineDraw } from "@/components/motion/LineDraw";
import { ProjectGallery, ProjectPhoto } from "@/components/ProjectGallery";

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
            <Reveal as="h1" className="display-title">{project.title}</Reveal>
            {project.subtitle && <p className="project-detail-subtitle">{project.subtitle}</p>}
          </div>
        </div>
      </section>

      <div className="container-site">
        <ProjectGallery project={project} transitioning={isViewTransitioning} transitionImage={enteredWithViewTransition ? getProjectImages(projectCard).webp : undefined}>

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

        </ProjectGallery>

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
