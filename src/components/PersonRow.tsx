type PersonRowProps = {
  photo?: string;
  photoWebp?: string;
  photoMobile?: string;
  photoMobileWebp?: string;
  alt: string;
  label: string;
  name: string;
  bio: string[];
  reverse?: boolean;
};

export function PersonRow({
  photo,
  photoWebp,
  photoMobile,
  photoMobileWebp,
  alt,
  label,
  name,
  bio,
  reverse = false,
}: PersonRowProps) {
  return (
    <article className={`person-row${reverse ? " person-row--reverse" : ""}`}>
      <figure className="person-row__photo">
        {photo ? (
          <picture>
            {photoMobileWebp && (
              <source media="(max-width: 767px)" srcSet={photoMobileWebp} type="image/webp" />
            )}
            {photoMobile && (
              <source media="(max-width: 767px)" srcSet={photoMobile} />
            )}
            {photoWebp && (
              <source srcSet={photoWebp} type="image/webp" />
            )}
            <img src={photo} alt={alt} width="400" height="520" loading="lazy" />
          </picture>
        ) : (
          <div className="media-placeholder person-row__placeholder">
            <span>[Photo: {name}]</span>
          </div>
        )}
      </figure>
      <div className="person-row__copy">
        <p className="eyebrow section-label">
          <span className="eyebrow-mark" />
          {label}
        </p>
        <h3>{name}</h3>
        <div className="person-row__bio">
          {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </article>
  );
}
