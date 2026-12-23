import googleIcon from "@/assets/icons/google.svg";

type GoogleReviewCardProps = {
  name: string;
  detail?: string;
  photo?: string;
  profileUrl?: string;
  rating: number | undefined;
  source: string;
  text: string;
};

const starPath = "m12 2 3.09 6.26 6.91 1-5 4.88 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.26l6.91-1L12 2Z";

export function GoogleReviewCard({ name, detail, photo, profileUrl, rating, source, text }: GoogleReviewCardProps) {
  return (
    <article className="google-review-card">
      <div className="google-review-card__header">
        <span className="google-review-card__avatar" aria-hidden="true">
          {name.trim().charAt(0).toUpperCase()}
          {photo && (
            <img
              src={photo}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(event) => { event.currentTarget.hidden = true; }}
            />
          )}
        </span>
        <div className="google-review-card__identity">
          <h3>
            {profileUrl ? <a href={profileUrl} target="_blank" rel="noopener noreferrer">{name}</a> : name}
          </h3>
          {detail && <p>{detail}</p>}
        </div>
        <span
          className="mask-icon google-review-card__google"
          style={{ maskImage: `url("${googleIcon}")`, WebkitMaskImage: `url("${googleIcon}")` }}
          aria-hidden="true"
        />
      </div>
      <div className="google-review-card__rating">
        {rating != null && (
          <span className="testimonial-stars" role="img" aria-label={`${rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((star) => {
              const fill = Math.min(1, Math.max(0, rating - star)) * 100;
              return (
                <svg key={star} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="var(--line-strong)" d={starPath} />
                  <path fill="currentColor" d={starPath} style={{ clipPath: `inset(0 ${100 - fill}% 0 0)` }} />
                </svg>
              );
            })}
          </span>
        )}
        {source && <span>{source}</span>}
      </div>
      {text && <p className="google-review-card__text">{text}</p>}
    </article>
  );
}
