import projectData from "@/data/projects.json";

type Project = (typeof projectData)[number];

const projectImages = import.meta.glob<string>(
  "/src/assets/images/projects/*.{webp,jpg}",
  { eager: true, query: "?url", import: "default" },
);

export function getProjectImages(project: Project) {
  const path = `/src/assets/images/projects/${project.image}`;
  const webp = projectImages[`${path}.webp`];
  const jpg = projectImages[`${path}.jpg`];

  if (!webp || !jpg) {
    throw new Error(`Missing project image formats for "${project.slug}"`);
  }

  return { webp, jpg };
}
