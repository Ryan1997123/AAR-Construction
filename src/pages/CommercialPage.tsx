import { Link } from "react-router-dom";
import { useRef } from "react";
import { EstimateCta } from "@/components/EstimateCta";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";
import { LineDraw } from "@/components/motion/LineDraw";
import { Parallax } from "@/components/motion/Parallax";
import ownersPhotoJpg from "@/assets/images/com-owners-developers.jpg";
import ownersPhotoWebp from "@/assets/images/com-owners-developers.webp";

const services = [
  {
    name: "Single Family Homes",
    description: "Brand New Construction, Full Gut Renovations, Home Additions, Interior and Exterior Renovations, Fix and Flips",
  },
  {
    name: "Multi Family Homes",
    description: "Brand New Construction, Building Renovations, Full Gut Unit Renovations, Common Area Improvements, C.O Upgrades",
  },
  {
    name: "Apartments and Condos",
    description: "Full Gut Renovations, Kitchen and Bathroom Remodeling, Flooring, Interior Finishes, Fix and Flips",
  },
  {
    name: "Retail Spaces",
    description: "Retail Build-Outs, Storefront Renovations, Tenant Improvements, Interior Alterations, Interior and Exterior Finishes",
  },
  {
    name: "Corporate and Office Spaces",
    description: "Office Build-Outs, Workspace Reconfigurations, Reception Areas, Partition Installation, Suspended Ceilings, Interior Renovations",
  },
  {
    name: "Institutional Facilities",
    description: "Facility Renovations, Educational Spaces, Community Centers, Accessibility Improvements, Interior and Exterior Restorations",
  },
];

const intro = [
  "At the center of our approach, we focus on delivering high-quality construction solutions to meet the specific needs and long-term objectives of each client. From investment properties to large institutional facilities, our capabilities extend a wide range of sectors. With a strong architectural background and over a decade of construction experience, we understand the complexities of commercial construction.",
  "We emphasize strategic planning, efficient resource allocation, clear communication, and rigorous quality control to meet established project timelines and client requirements. Our objective is to deliver functional, adaptable, and enduring commercial spaces that enhance property value, support business growth, and accommodate the evolving demands of the industries we serve.",
];

function SectionLabel({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`eyebrow section-label${dark ? " section-label-dark" : ""}`}>
      <span className="eyebrow-mark" />
      {children}
    </p>
  );
}

export function CommercialPage() {
  const workRef = useRef<HTMLElement>(null);
  return (
    <main className="commercial-page" id="main-content">
      <section className="commercial-hero">
        <div className="container-site">
          <SectionLabel dark>Commercial</SectionLabel>
          <Reveal as="h1" className="page-title">Building Purposeful Spaces for Ambitious Projects</Reveal>
          <div className="commercial-hero-aside">
            <Link className="btn btn-primary" to="/contact#bid">
              Connect with our team <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="commercial-projects">
        <div className="container-site">
          <h2 className="sr-only">Featured commercial projects</h2>
          <ProjectCarousel />
          <div className="text-intro commercial-intro">
            {intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Link className="btn btn-dark commercial-see-projects-button" to="/portfolio?type=commercial">
            See projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="commercial-services">
        <div className="container-site">
          <div className="section-head">
            <SectionLabel dark>Services</SectionLabel>
            <h2>What We Build</h2>
          </div>
          <div className="commercial-service-grid">
            {services.map((service, index) => (
              <Reveal as="article" className="service-item" key={service.name} delay={(index % 3) * 0.08}>
                <LineDraw className="service-item__bar" />
                <Reveal delay={0.8}>
                  <p className="eyebrow service-item__number">0{index + 1}</p>
                  <h3>{service.name}</h3>
                  <p className="service-item__description">{service.description}</p>
                </Reveal>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="commercial-how-we-work" ref={workRef}>
        <div className="container-site commercial-how-we-work-grid">
          <figure className="commercial-how-we-work-photo">
            <ImageReveal className="image-reveal-fill">
              <Parallax target={workRef} distance={30}>
              <picture>
                <source srcSet={ownersPhotoWebp} type="image/webp" />
                <Photo
                  src={ownersPhotoJpg}
                  alt="AAR crew and truck on a job site"
                  width="480"
                  height="638"
                  loading="lazy"
                />
              </picture>
              </Parallax>
            </ImageReveal>
          </figure>
          <div className="commercial-how-we-work-copy">
            <h2>How we work with owners and developers</h2>
            <p>
              Working with us means partnering with a contractor who understands real estate
              investment first-hand. As developers ourselves, we recognize the unique financial
              restrictions and incentives behind every project.
            </p>
            <p>
              We prioritize cost efficiency, timely execution, and increasing property value
              without compromising construction quality.
            </p>
          </div>
        </div>
      </section>

      <EstimateCta
        label="Get in touch"
        title="Planning a Commercial Project?"
        button="Request an Estimate →"
        showCall={false}
      />
    </main>
  );
}
