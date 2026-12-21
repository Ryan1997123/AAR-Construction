import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import projectData from "@/data/projects.json";
import { Button } from "@/components/Button";
import { EstimateCta } from "@/components/EstimateCta";
import { PdfDownloadCard } from "@/components/PdfDownloadCard";
import { ProjectCard } from "@/components/ProjectCard";

type ProjectFilter = "all" | "residential" | "commercial";

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(6);
  const requestedType = searchParams.get("type");
  const selectedFilter: ProjectFilter =
    requestedType === "residential" || requestedType === "commercial"
      ? requestedType
      : "all";
  const filteredProjects = projectData.filter(
    (project) => selectedFilter === "all" || project.type === selectedFilter,
  );

  useEffect(() => {
    setVisibleCount(6);
  }, [selectedFilter]);

  const selectFilter = (filter: ProjectFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (filter === "all") {
      nextParams.delete("type");
    } else {
      nextParams.set("type", filter);
    }
    setSearchParams(nextParams);
  };

  return (
    <main className="portfolio-page" id="main-content">
      <section className="portfolio-hero">
        <div className="site-container">
          <p className="eyebrow portfolio-eyebrow"><span className="eyebrow-mark" />Portfolio</p>
          <div className="portfolio-hero-row">
            <h1>Our work across New York City, Yonkers and Westchester.</h1>
            <p>Residential and commercial projects, credited to the professionals we built them with.</p>
          </div>
        </div>
      </section>

      <section className="portfolio-projects" aria-label="Portfolio projects">
        <div className="site-container">
          <div className="portfolio-filter-row">
            <div className="portfolio-filter-group" role="group" aria-label="Filter projects">
              {([
                ["all", "All projects"],
                ["residential", "Residential"],
                ["commercial", "Commercial"],
              ] as const).map(([filter, label]) => (
                <button
                  className="filter-pill"
                  type="button"
                  aria-pressed={selectedFilter === filter}
                  key={filter}
                  onClick={() => selectFilter(filter)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="eyebrow portfolio-project-count">
              {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
            </p>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="portfolio-grid">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  project={project}
                  key={project.slug}
                  hiddenOnMobile={index >= visibleCount}
                />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty-state">
              <p>No projects in this category yet.</p>
              <Link className="text-link" to="/portfolio">
                View all projects
              </Link>
            </div>
          )}

          {filteredProjects.length > 6 && (
            <Button
              className="portfolio-load-more"
              variant="outline"
              type="button"
              onClick={() => setVisibleCount((count) => Math.min(count + 6, filteredProjects.length))}
              aria-hidden={visibleCount >= filteredProjects.length}
              tabIndex={visibleCount >= filteredProjects.length ? -1 : undefined}
            >
              Load more projects <span aria-hidden="true">→</span>
            </Button>
          )}

          <PdfDownloadCard />
        </div>
      </section>

      <EstimateCta />
    </main>
  );
}
