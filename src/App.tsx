import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { HomePage } from "@/pages/HomePage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { ProfessionalsPage } from "@/pages/ProfessionalsPage";
import { ResidentialPage } from "@/pages/ResidentialPage";

function SiteLayout() {
  const { pathname, hash } = useLocation();
  const isHomePage = pathname === "/";
  const isPortfolioPage = pathname === "/portfolio";
  const isResidentialPage = pathname === "/residential";

  useEffect(() => {
    const pageMetadata = isHomePage
      ? {
          title: "AAR Construction | Residential & Commercial Contractor",
          description: "AAR Construction is a general contractor serving New York City, Yonkers, and Westchester.",
        }
      : isPortfolioPage
        ? {
            title: "Portfolio | AAR Construction",
            description: "Explore AAR Construction's residential and commercial projects across New York City, Yonkers, and Westchester.",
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
  }, [isHomePage, isPortfolioPage, isResidentialPage]);

  useEffect(() => {
    if (!hash) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/professionals" element={<ProfessionalsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/residential" element={<ResidentialPage />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer showAudienceLinks={isHomePage} bidLink={false} />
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
