import { GoogleReviewCard } from "@/components/GoogleReviewCard";
import { testimonials } from "@/data/testimonials";
import { sameReviewer, type LiveReviews } from "@/lib/featurableReviews";

export function LiveGoogleReviews({ live }: { live: LiveReviews | null }) {
  const reviews = live?.reviews
    .filter((review) => review.text && !testimonials.some((item) => sameReviewer(item.reviewer, review.name)))
    .slice(0, 6);
  if (!live || !reviews?.length) return null;

  return (
    <div className="live-google-reviews">
      <section aria-labelledby="live-google-reviews-heading">
        <h2 id="live-google-reviews-heading">What Clients Say on Google</h2>
        <p className="live-google-reviews__summary">
          {live.rating.toFixed(1)} stars from {live.total} Google reviews.
        </p>
        <ul className="testimonial-grid">
          {reviews.map((review) => (
            <li key={review.id}>
              <GoogleReviewCard
                name={review.name}
                photo={review.photo}
                rating={review.rating}
                source={review.when}
                text={review.text}
              />
            </li>
          ))}
        </ul>
        {live.showBranding && (
          <p className="live-google-reviews__attributions">
            Powered by <a href="https://featurable.com" target="_blank" rel="noopener noreferrer">Featurable</a>
          </p>
        )}
      </section>
    </div>
  );
}
