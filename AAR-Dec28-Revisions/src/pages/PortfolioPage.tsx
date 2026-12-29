import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import projectData from "@/data/projects.json";
import { EstimateCta } from "@/components/EstimateCta";
import { PdfDownloadCard } from "@/components/PdfDownloadCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

export function PortfolioPage() {
  const [columns, setColumns] = useState(() => window.innerWidth >= 1101 ? 3 : window.innerWidth >= 768 ? 2 : 1);
  useEffect(() => {
    const update = () => setColumns(window.innerWidth >= 1101 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const listType = type === "residential" || type === "commercial" ? type : null;
  const label = listType === "residential" ? "Residential" : "Commercial";
  const projects = listType ? projectData.filter((project) => project.type === listType) : projectData;

  return (
    <main className="portfolio-page" id="main-content">
      {listType ? (
        <section className="portfolio-list-hero">
          <div className="site-container">
            <p className="eyebrow portfolio-list-eyebrow"><span className="eyebrow-mark" />Portfolio / {label}</p>
            <div className="portfolio-list-hero-row">
              <Reveal as="h1" className="page-title">{label} projects across New York City, Yonkers and Westchester.</Reveal>
              <p>{listType === "residential"
                ? "Tailored residential construction driven by precision and lasting quality."
                : "Delivering Excellence at every scale."}</p>
            </div>
          </div>
        </section>
      ) : (
        <section className="portfolio-hero">
          <div className="site-container">
            <p className="eyebrow portfolio-eyebrow"><span className="eyebrow-mark" />Portfolio</p>
            <div className="portfolio-hero-row">
              <Reveal as="h1" className="display-title">Our Reputation, Built One Project at a Time.</Reveal>
            </div>
          </div>
        </section>
      )}

      <section className="portfolio-projects" aria-labelledby="portfolio-projects-heading">
        <div className="site-container">
          <div className="portfolio-projects-header">
            <h2 id="portfolio-projects-heading">{listType ? `Selected ${label} Projects` : "Selected Projects"}</h2>
            <p className="eyebrow portfolio-project-count">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>
          </div>

          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={(index % columns) * 0.08}>
                <ProjectCard project={listType ? { ...project, index: String(index + 1).padStart(2, "0") } : project} />
              </Reveal>
            ))}
          </div>

          <PdfDownloadCard />
        </div>
      </section>

      <EstimateCta showLabel={false} button="Request an Estimate →" title={listType === "commercial" ? "Planning a Commercial Project?" : undefined} />
    </main>
  );
}
