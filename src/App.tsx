import { useEffect } from "react";
import { BrowserRouter, matchPath, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonMotion } from "@/components/ButtonMotion";
import { ButtonStroke } from "@/components/ButtonStroke";
import { ScrollParallax } from "@/components/ScrollParallax";
import { HomePage } from "@/pages/HomePage";
import { ContactPage } from "@/pages/ContactPage";
import { AboutPage } from "@/pages/AboutPage";
import { CommercialPage } from "@/pages/CommercialPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { ProfessionalsPage } from "@/pages/ProfessionalsPage";
import { ResidentialPage } from "@/pages/ResidentialPage";
import { ThankYouPage } from "@/pages/ThankYouPage";
import projectDetails from "@/data/project-details.json";

function SiteLayout() {
  const { pathname, search, hash } = useLocation();
  const isHomePage = pathname === "/";
  const isPortfolioPage = pathname === "/portfolio";
  const isCommercialPage = pathname === "/commercial";
  const isAboutPage = pathname === "/about";
  const isContactPage = pathname === "/contact";
  const isThankYouPage = pathname === "/thank-you";
  const isResidentialPage = pathname === "/residential";
  const projectSlug = matchPath("/portfolio/:slug", pathname)?.params.slug;
  const project = projectDetails.find((item) => item.slug === projectSlug);
  const portfolioType = isPortfolioPage ? new URLSearchParams(search).get("type") : null;

  useEffect(() => {
    const pageMetadata = project
      ? {
          title: `${project.title}: ${project.subtitle} | AAR Construction`,
          description: `${project.title}: ${project.subtitle}. ${project.story[0]}`,
        }
      : isHomePage
      ? {
          title: "AAR Construction | Residential & Commercial Contractor",
          description: "AAR Construction is a general contractor serving New York City, Yonkers, and Westchester.",
        }
      : isPortfolioPage
        ? {
            title: portfolioType === "residential"
              ? "Residential Projects | AAR Construction"
              : portfolioType === "commercial"
                ? "Commercial Projects | AAR Construction"
                : "Portfolio | AAR Construction",
            description: "Explore AAR Construction's residential and commercial projects across New York City, Yonkers, and Westchester.",
          }
      : isAboutPage
        ? {
            title: "About | AAR Construction",
            description: "Family-owned general contractor serving New York City, Yonkers and Westchester. Learn about the founders and team behind AAR Construction.",
          }
      : isContactPage
        ? {
            title: "Contact | AAR Construction",
            description: "Contact AAR Construction, a general contractor serving New York City, Yonkers and Westchester, to discuss your residential or commercial project.",
          }
      : isThankYouPage
        ? {
            title: "Thank You | AAR Construction",
            description: "Thank you for contacting AAR Construction. Our team will be in touch shortly.",
          }
        : isCommercialPage
          ? {
              title: "Commercial Construction | AAR Construction",
              description: "At the center of our approach, we focus on delivering high-quality construction solutions to meet the specific needs and long-term objectives of each client.",
            }
        : isResidentialPage
          ? {
              title: "Residential Construction | AAR Construction",
              description: "Tailored residential construction driven by precision and lasting quality.",
            }
        : {
            title: "Professionals | AAR Construction",
            description: "AAR Construction partners with architects, designers, and developers to bring thoughtful projects to life.",
          };

    document.title = pageMetadata.title;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", pageMetadata.description);
  }, [project, portfolioType, isHomePage, isPortfolioPage, isAboutPage, isContactPage, isThankYouPage, isCommercialPage, isResidentialPage]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!hash || isContactPage) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, pathname, isContactPage]);

  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/professionals" element={<ProfessionalsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/residential" element={<Navigate to="/portfolio?type=residential" replace />} />
        <Route path="/portfolio/commercial" element={<Navigate to="/portfolio?type=commercial" replace />} />
        <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/residential" element={<ResidentialPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer showAudienceLinks={isHomePage} />
      <ButtonMotion />
      <ButtonStroke />
      <ScrollParallax />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
