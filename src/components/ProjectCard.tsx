import { Link } from "react-router-dom";
import projectData from "@/data/projects.json";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";
import { getProjectImages } from "@/lib/projectImages";

type Project = (typeof projectData)[number];

export function ProjectCard({ project }: { project: Project }) {
  const { webp, jpg } = getProjectImages(project);

  return (
    <Link
      className="project-card"
      to={`/portfolio/${project.slug}`}
      viewTransition
    >
      <ImageReveal as="span" className="project-card__image" style={{ viewTransitionName: `project-${project.slug}` }}>
        <picture data-cursor="view">
          <source srcSet={webp} type="image/webp" />
          <Photo
            className="project-card__photo"
            src={jpg}
            alt={`${project.title} — ${project.meta}`}
            width="384"
            height="304"
            loading="lazy"
          />
        </picture>
      </ImageReveal>
      <span className="project-card__caption">
        <span className="project-card__index">{project.index}</span>
        <span className="project-card__details">
          <span className="project-card__title">{project.title}</span>
          <span className="project-card__meta eyebrow">{project.meta}</span>
        </span>
      </span>
    </Link>
  );
}
