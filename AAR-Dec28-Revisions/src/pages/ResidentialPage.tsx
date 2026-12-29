import { Link } from "react-router-dom";
import { useRef } from "react";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";
import { LineHeading } from "@/components/motion/LineHeading";
import { LineDraw } from "@/components/motion/LineDraw";
import { Parallax } from "@/components/motion/Parallax";
import { motion } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { EstimateCta } from "@/components/EstimateCta";
import { ProjectCaption } from "@/components/ProjectCaption";
import livingRoom800Jpg from "@/assets/images/res-project-01-living-room-800.jpg";
import livingRoom800Webp from "@/assets/images/res-project-01-living-room-800.webp";
import livingRoom1600Jpg from "@/assets/images/res-project-01-living-room-1600.jpg";
import livingRoom1600Webp from "@/assets/images/res-project-01-living-room-1600.webp";
import projectBeforeJpg from "@/assets/images/res-project-02-before.jpg";
import projectBeforeWebp from "@/assets/images/res-project-02-before.webp";
import planJpg from "@/assets/images/res-project-02-plan-bath.jpg";
import planWebp from "@/assets/images/res-project-02-plan-bath.webp";
import planMobileJpg from "@/assets/images/res-project-02-plan-bath-mobile.jpg";
import planMobileWebp from "@/assets/images/res-project-02-plan-bath-mobile.webp";
import projectAfterJpg from "@/assets/images/res-project-02-after.jpg";
import projectAfterWebp from "@/assets/images/res-project-02-after.webp";
import coopsDesktopJpg from "@/assets/images/res-coops-condos.jpg";
import coopsDesktopWebp from "@/assets/images/res-coops-condos.webp";
import coopsMobileJpg from "@/assets/images/res-coops-condos-mobile.jpg";
import coopsMobileWebp from "@/assets/images/res-coops-condos-mobile.webp";
import processDesktopJpg from "@/assets/images/res-process-tuckahoe.jpg";
import processDesktopWebp from "@/assets/images/res-process-tuckahoe.webp";
import processMobileJpg from "@/assets/images/res-process-tuckahoe-mobile.jpg";
import processMobileWebp from "@/assets/images/res-process-tuckahoe-mobile.webp";

const services = [
  {
    name: "Kitchens",
    description: "Complete Remodeling, Cabinets and Countertops, Backsplash Installs, Kitchen Islands",
  },
  {
    name: "Bathrooms",
    description: "Complete Remodeling, Walk-in Showers and Bathtubs, Wall and Floor Tiling, Fixtures",
  },
  {
    name: "Flooring",
    description: "Hardwood Installation and Finishing, Engineered Flooring, Vinyl Flooring, Tile Installation",
  },
  {
    name: "Interiors",
    description: "Paint and Plaster, Skim Coat, Doors, Interior Framing, Drywall, Trim and Molding, Millwork",
  },
  {
    name: "Exteriors",
    description: "Decks, Siding, Roofing, Windows and Doors, Exterior Painting, Stucco, Porches, Gutters",
  },
  {
    name: "Landscaping",
    description: "Driveways, Paving, Masonry Repairs, Patios, Walkways, Retaining Walls, Fencing, Concrete",
  },
];

const processSteps = [
  {
    title: "Request an Estimate",
    description: "Tell us about your project, vision, and what your dream result looks like.",
  },
  {
    title: "Consultation and Site Walkthrough",
    description: "Meet with one of our team members to discuss existing conditions, determine scope of work, and timeline requirements.",
  },
  {
    title: "Construction and Project Execution",
    description: "As your vision comes to life you will receive transparent communication and relay any necessary change orders.",
  },
  {
    title: "Final Walkthrough",
    description: "Enjoy your newly completed space and ensure every detail meets your expectations.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="eyebrow section-label">
      <span className="eyebrow-mark" />
      {children}
    </p>
  );
}

function SequenceLabel({ title, note }: { title: string; note: string }) {
  return (
    <figcaption className="res-sequence-label">
      <span className="res-sequence-label-title">{title}</span>
      <span className="res-sequence-label-note">· {note}</span>
    </figcaption>
  );
}

export function ResidentialPage() {
  const homesRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPreference();
  const verticalArrows = window.matchMedia("(max-width: 1023px)").matches;
  return (
    <main className="residential-page" id="main-content">
      <section className="residential-hero">
        <div className="container-site">
          <SectionLabel>Residential</SectionLabel>
          <LineHeading className="page-title">Exceptional Homes Built for Everyday Living</LineHeading>
          <div className="residential-hero-aside">
            <p>Tailored residential construction driven by precision and lasting quality.</p>
            <Link className="btn btn-primary residential-hero-button" to="/contact#estimate">
              Request an Estimate <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="residential-homes" ref={homesRef}>
        <div className="container-site">
          <h2 className="sr-only">Featured residential project</h2>
          <article className="res-project-one">
            <div className="res-project-one-row">
              <figure className="res-project-one-photo">
                <ImageReveal className="image-reveal-fill">
                <Parallax target={homesRef} distance={40}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${livingRoom800Webp} 800w, ${livingRoom1600Webp} 1600w`}
                    sizes="(max-width: 767px) 350px, (max-width: 1023px) 60vw, 784px"
                  />
                  <Photo
                    src={livingRoom1600Jpg}
                    srcSet={`${livingRoom800Jpg} 800w, ${livingRoom1600Jpg} 1600w`}
                    sizes="(max-width: 767px) 350px, (max-width: 1023px) 60vw, 784px"
                    alt="Renovated Bronxville living room with stone fireplace and custom interior details"
                    width="784"
                    height="523"
                    fetchPriority="high"
                  />
                </picture>
                </Parallax>
                </ImageReveal>
              </figure>
              <div className="res-project-story">
                <p>
                  At AAR Construction, we believe a home is more than just a place to live. It&apos;s
                  where families grow, memories are made, and life&apos;s most meaningful moments take
                  place.
                </p>
                <p>
                  Every home has its own story, and we take pride in helping homeowners create
                  spaces that reflect their personalities, lifestyles, and aspirations. As a
                  family-owned company, we value building genuine relationships with our clients
                  through detailed communication, transparency, and mutual trust.
                </p>
              </div>
            </div>
            <ProjectCaption
              title="Bronxville, New York"
              meta="Single Family Full Gut Renovation"
              link={{ to: "/portfolio/tuckahoe-single-family-gut-renovation", label: "View project" }}
            />
          </article>

          <h2 className="residential-craftsmanship">Craftsmanship: Every Step of the Way</h2>
          <p className="residential-craftsmanship-intro">From demolition to drawings to the finished bath.</p>

          <article className="res-project-two">
            <div className="res-project-two-images">
              <figure className="res-project-two-before">
                <ImageReveal className="res-sequence-photo">
                <picture>
                  <source srcSet={projectBeforeWebp} type="image/webp" />
                  <Photo
                    src={projectBeforeJpg}
                    alt="Before demolition"
                    width="376"
                    height="501"
                    loading="lazy"
                  />
                </picture>
                </ImageReveal>
                <SequenceLabel title="Before" note="Gutted to the studs" />
              </figure>
              <motion.span className="res-sequence-arrow res-sequence-arrow-first" aria-hidden="true"
                initial={reducedMotion ? false : { opacity: 0, x: verticalArrows ? 0 : -8, y: verticalArrows ? -8 : 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.45, ease: EASE }}>
                <ArrowRight className="res-sequence-arrow-horizontal" strokeWidth={2} />
                <ArrowDown className="res-sequence-arrow-vertical" strokeWidth={2} />
              </motion.span>
              <figure className="res-project-two-floor-plan">
                <ImageReveal className="res-sequence-photo" delay={0.15}>
                <picture>
                  <source media="(max-width: 1023px)" srcSet={planMobileWebp} type="image/webp" />
                  <source media="(max-width: 1023px)" srcSet={planMobileJpg} />
                  <source srcSet={planWebp} type="image/webp" />
                  <Photo
                    src={planJpg}
                    alt="Architectural plan of the bathroom"
                    width="376"
                    height="501"
                    loading="lazy"
                  />
                </picture>
                </ImageReveal>
                <SequenceLabel title="The plan" note="Layout and fixture plan" />
              </figure>
              <motion.span className="res-sequence-arrow res-sequence-arrow-second" aria-hidden="true"
                initial={reducedMotion ? false : { opacity: 0, x: verticalArrows ? 0 : -8, y: verticalArrows ? -8 : 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.6, ease: EASE }}>
                <ArrowRight className="res-sequence-arrow-horizontal" strokeWidth={2} />
                <ArrowDown className="res-sequence-arrow-vertical" strokeWidth={2} />
              </motion.span>
              <figure className="res-project-two-after">
                <ImageReveal className="res-sequence-photo" delay={0.3}>
                <picture>
                  <source srcSet={projectAfterWebp} type="image/webp" />
                  <Photo
                    src={projectAfterJpg}
                    alt="Finished bathroom"
                    width="376"
                    height="501"
                    loading="lazy"
                  />
                </picture>
                </ImageReveal>
                <SequenceLabel title="After" note="Finished bathroom" />
              </figure>
            </div>
            <ProjectCaption title="Hyde Park, New York" meta="Single Family Full Gut Renovation" />
          </article>

          <Link className="btn btn-dark residential-projects-button" to="/portfolio?type=residential">
            See all residential projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="residential-services">
        <div className="container-site">
          <div className="section-head">
            <h2>Our Services</h2>
          </div>
          <div className="residential-service-grid">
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

      <section className="residential-coops">
        <div className="container-site residential-coops-grid">
          <figure className="residential-coops-photo">
            <ImageReveal className="image-reveal-fill">
              <picture>
                <source media="(max-width: 767px)" srcSet={coopsMobileWebp} type="image/webp" />
                <source media="(max-width: 767px)" srcSet={coopsMobileJpg} />
                <source srcSet={coopsDesktopWebp} type="image/webp" />
                <Photo
                  src={coopsDesktopJpg}
                  alt="Co-op building entrance in New York City"
                  width="600"
                  height="460"
                  loading="lazy"
                />
              </picture>
            </ImageReveal>
          </figure>
          <div className="residential-coops-copy">
            <h2>Co-ops and condos, handled</h2>
            <p>Board approvals, alteration agreements and building rules are part of the plan from day one.</p>
            <Link className="text-link" to="/contact#estimate">
              Talk to us about your vision <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="residential-process">
        <div className="container-site residential-process-grid">
          <div className="residential-process-copy">
            <h2>Our Process</h2>
            <RevealGroup as="ol" className="residential-process-steps">
              {processSteps.map((step, index) => (
                <Reveal as="li" className="process-step" key={step.title}>
                  <LineDraw className="process-step__bar" />
                  <Reveal className="process-step__content" delay={0.8}>
                    <p className="eyebrow process-step__number">Step 0{index + 1}</p>
                    <h3>{step.title}</h3>
                    <p className="process-step__description">{step.description}</p>
                  </Reveal>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
          <figure className="residential-process-photo">
            <picture>
              <source media="(max-width: 767px)" srcSet={processMobileWebp} type="image/webp" />
              <source media="(max-width: 767px)" srcSet={processMobileJpg} />
              <source srcSet={processDesktopWebp} type="image/webp" />
              <Photo
                src={processDesktopJpg}
                alt="Wooden deck with flower planters at a Tuckahoe home"
                width="600"
                height="690"
                loading="lazy"
              />
            </picture>
            <span className="photo-tag">Tuckahoe, New York</span>
          </figure>
        </div>
      </section>

      <EstimateCta showLabel={false} button="Request an Estimate →" />
    </main>
  );
}
