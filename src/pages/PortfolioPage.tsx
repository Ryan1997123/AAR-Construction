import projectData from "@/data/projects.json";
import { EstimateCta } from "@/components/EstimateCta";
import { PdfDownloadCard } from "@/components/PdfDownloadCard";
import { ProjectCard } from "@/components/ProjectCard";

export function PortfolioPage() {
  return (
    <main className="portfolio-page" id="main-content">
      <section className="portfolio-hero">
        <div className="site-container">
          <p className="eyebrow portfolio-eyebrow"><span className="eyebrow-mark" />Portfolio</p>
          <div className="portfolio-hero-row">
            <h1>Our Reputation, Built One Project at a Time.</h1>
          </div>
        </div>
      </section>

      <section className="portfolio-projects" aria-label="Portfolio projects">
        <div className="site-container">
          <div className="portfolio-filter-row">
            <div className="portfolio-filter-group" role="group" aria-label="Filter projects">
              <button className="filter-pill" type="button" aria-pressed="true">
                All projects
              </button>
            </div>
            <p className="eyebrow portfolio-project-count">
              {projectData.length} {projectData.length === 1 ? "project" : "projects"}
            </p>
          </div>

          <div className="portfolio-grid">
            {projectData.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>

          <PdfDownloadCard />
        </div>
      </section>

      <EstimateCta variant="light" button="Request an Estimate →" />
    </main>
  );
}
