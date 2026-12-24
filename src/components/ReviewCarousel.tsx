import { Children, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Carousel, useCarousel } from "motion-plus/react";
import { useReducedMotionPreference } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";

function Controls() {
  const { currentPage, totalPages, nextPage, prevPage } = useCarousel();

  return (
    <div className="review-carousel__controls">
      <p className="eyebrow review-carousel__counter" aria-live="polite">
        {String(currentPage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
      </p>
      <div className="review-carousel__buttons">
        <button type="button" aria-label="Previous reviews" onClick={() => prevPage()}><span aria-hidden="true">←</span></button>
        <button type="button" aria-label="Next reviews" onClick={() => nextPage()}><span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}

export function ReviewCarousel({ children }: { children: ReactNode }) {
  const [controlsSlot, setControlsSlot] = useState<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const items = Children.toArray(children).map((card, index) => (
    <Reveal className="review-carousel__item" delay={index * 0.08} key={index}>{card}</Reveal>
  ));

  return (
    <div className="review-carousel">
      <Carousel
        aria-label="Google reviews from professionals"
        items={items}
        gap={24}
        overflow
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 40 }}
      >
        {controlsSlot && createPortal(<Controls />, controlsSlot)}
      </Carousel>
      <div ref={setControlsSlot} />
    </div>
  );
}