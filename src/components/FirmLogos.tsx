import { useEffect, useState } from "react";
import { Ticker } from "motion-plus/react";
import { firms } from "@/data/firms";

const SPEED = 40;

const logos = firms.map((firm) => (
  <div className="firm-logo" key={firm.name}>
    <img src={firm.logo} alt={firm.name} draggable={false} />
  </div>
));

export function FirmLogos() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", update);
    update();
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section className="firms" id="firms" aria-labelledby="firms-title">
      <div className="site-container">
        <div className="firms-heading">
          <h2 className="eyebrow" id="firms-title"><span className="eyebrow-mark" />Firms We&rsquo;ve Built With</h2>
          {!reducedMotion && (
            <button type="button" aria-label={paused ? "Play logo scroller" : "Pause logo scroller"} onClick={() => setPaused(!paused)}>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
              </svg>
            </button>
          )}
        </div>
        {reducedMotion && <div className="firms-static">{logos}</div>}
      </div>
      {!reducedMotion && (
        <Ticker className="firms-ticker" items={logos} gap={0} velocity={paused ? 0 : SPEED} hoverFactor={0} />
      )}
    </section>
  );
}