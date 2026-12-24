import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Carousel, useCarousel } from "motion-plus/react";
import { useReducedMotionPreference } from "@/lib/motion";

type Pager = { next: () => void; previous: () => void };

type ArrowsProps = {
  previousLabel: string;
  nextLabel: string;
  previousClassName: string;
  nextClassName: string;
  onChange: (index: number) => void;
  onReady: (pager: Pager) => void;
};

function Arrows({ previousLabel, nextLabel, previousClassName, nextClassName, onChange, onReady }: ArrowsProps) {
  const { currentPage, nextPage, prevPage } = useCarousel();

  useEffect(() => {
    onReady({ next: nextPage, previous: prevPage });
  });

  useEffect(() => {
    onChange(currentPage);
  }, [currentPage, onChange]);

  return (
    <>
      <button className={previousClassName} type="button" aria-label={previousLabel} onClick={() => prevPage()}>
        <span aria-hidden="true">←</span>
      </button>
      <button className={nextClassName} type="button" aria-label={nextLabel} onClick={() => nextPage()}>
        <span aria-hidden="true">→</span>
      </button>
    </>
  );
}

type MotionCarouselProps = Omit<ArrowsProps, "onReady"> & {
  label: string;
  className: string;
  items: ReactNode[];
};

export function MotionCarousel({ label, className, items, ...arrows }: MotionCarouselProps) {
  const [arrowSlot, setArrowSlot] = useState<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const pager = useRef<Pager | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (event.key === "ArrowLeft") pager.current?.previous();
    else pager.current?.next();
  };

  return (
    <div className={`motion-carousel ${className}`} role="group" aria-label={label} tabIndex={0} onKeyDown={handleKeyDown}>
      <Carousel
        className="motion-carousel__track"
        aria-label={label}
        items={items}
        itemSize="fill"
        gap={0}
        transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 40 }}
      >
        {arrowSlot && createPortal(
          <Arrows {...arrows} onReady={(value) => { pager.current = value; }} />,
          arrowSlot,
        )}
      </Carousel>
      <div ref={setArrowSlot} />
    </div>
  );
}