import { Link } from "react-router-dom";
import projectData from "@/data/projects.json";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";

type Project = (typeof projectData)[number];

const projectImages = import.meta.glob<string>(
  "/src/assets/images/projects/*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

function getProjectImages(project: Project) {
  const path = `/src/assets/images/projects/${project.image}`;
  const webp = projectImages[`${path}.webp`];
  const jpg = projectImages[`${path}.jpg`];

  if (!webp || !jpg) {
    throw new Error(`Missing project image formats for "${project.slug}"`);
  }

  return { webp, jpg };
}

export function ProjectCard({ project }: { project: Project }) {
  const { webp, jpg } = getProjectImages(project);

  return (
    <Link
      className="project-card"
      to={`/portfolio/${project.slug}`}
    >
      <ImageReveal as="span" className="project-card__image">
        <picture>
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
