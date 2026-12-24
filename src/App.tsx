import { useEffect, useState } from "react";
import { createBrowserRouter, matchPath, Navigate, Route, Routes, useLocation, useViewTransitionState } from "react-router-dom";
import { RouterProvider } from "react-router/dom";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonMotion } from "@/components/ButtonMotion";
import { ButtonStroke } from "@/components/ButtonStroke";
import { ScrollParallax } from "@/components/ScrollParallax";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";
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
  const location = useLocation();
  const { pathname, search } = location;
  const routeKey = `${pathname}${search}`;
  const [readyRoute, setReadyRoute] = useState(routeKey);
  const isViewTransitioning = useViewTransitionState(location);
  const [pageTransition, setPageTransition] = useState({ routeKey, generation: 0, skipFade: false });
  if (pageTransition.routeKey !== routeKey) {
    setPageTransition({
      routeKey,
      generation: pageTransition.generation + (isViewTransitioning ? 1 : 0),
      skipFade: isViewTransitioning,
    });
  }
  const reducedMotion = useReducedMotionPreference();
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
    if (pageTransition.skipFade) setReadyRoute(routeKey);
  }, [pageTransition.skipFade, routeKey]);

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

  return (
    <>
      <SmoothScroll readyRoute={readyRoute} />
      <SiteHeader />
      <AnimatePresence key={pageTransition.generation} mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          initial={reducedMotion || pageTransition.skipFade ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: EASE }}
          onAnimationComplete={() => setReadyRoute(routeKey)}
        >
      <Routes location={location}>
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
        <ButtonStroke />
        <ScrollParallax />
        </motion.div>
      </AnimatePresence>
      <Footer showAudienceLinks={isHomePage} />
      <ButtonMotion />
    </>
  );
}

const router = createBrowserRouter([{ path: "*", element: <SiteLayout /> }]);

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE }}>
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
