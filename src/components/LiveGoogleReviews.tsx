import { useEffect, useRef, useState } from "react";
import { GoogleReviewCard } from "@/components/GoogleReviewCard";
import { fetchGoogleReviews, type GooglePlaceReviews } from "@/lib/googleReviews";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export function LiveGoogleReviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<Promise<GooglePlaceReviews> | null>(null);
  const [place, setPlace] = useState<GooglePlaceReviews | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!apiKey || !container) return;

    let active = true;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      requestRef.current ??= fetchGoogleReviews(apiKey);
      requestRef.current.then((result) => {
        if (active && result.reviews?.length) setPlace(result);
      }).catch((error: unknown) => {
        console.error("Unable to load Google reviews:", error);
      });
    }, { rootMargin: "200px" });
    observer.observe(container);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  if (!apiKey) return null;

  return (
    <div className="live-google-reviews" ref={containerRef}>
      {place?.reviews?.length ? (
        <section aria-labelledby="live-google-reviews-heading">
          <h2 id="live-google-reviews-heading">What Clients Say on Google</h2>
          {place.rating != null && place.userRatingCount != null && (
            <p className="live-google-reviews__summary">
              {place.rating} stars from {place.userRatingCount} reviews on <span translate="no">Google Maps</span>. Showing the most relevant.
            </p>
          )}
          <ul className="testimonial-grid">
            {place.reviews.map((review, index) => (
              <li key={`${review.authorAttribution?.uri ?? review.authorAttribution?.displayName ?? "review"}-${index}`}>
                <GoogleReviewCard
                  name={review.authorAttribution?.displayName || "Google reviewer"}
                  photo={review.authorAttribution?.photoURI}
                  profileUrl={review.authorAttribution?.uri}
                  rating={review.rating}
                  source={review.relativePublishTimeDescription ?? ""}
                  text={review.text ?? ""}
                />
              </li>
            ))}
          </ul>
          {place.attributions?.some((attribution) => attribution.provider) && (
            <p className="live-google-reviews__attributions">
              {place.attributions.filter((attribution) => attribution.provider).map((attribution, index) => (
                <span key={`${attribution.provider}-${index}`}>
                  {index > 0 && ", "}
                  {attribution.providerURI
                    ? <a href={attribution.providerURI} target="_blank" rel="noopener noreferrer">{attribution.provider}</a>
                    : attribution.provider}
                </span>
              ))}
            </p>
          )}
          {place.googleMapsURI && place.userRatingCount != null && (
            <a className="text-link google-reviews-link" href={place.googleMapsURI} target="_blank" rel="noopener noreferrer">
              See all {place.userRatingCount} reviews on Google
            </a>
          )}
        </section>
      ) : null}
    </div>
  );
}
