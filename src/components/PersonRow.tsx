import { Photo } from "@/components/motion/Photo";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal, RevealGroup } from "@/components/motion/Reveal";

type PersonRowProps = {
  photo?: string;
  photoWebp?: string;
  photoMobile?: string;
  photoMobileWebp?: string;
  alt: string;
  label: string;
  name: string;
  bio: string[];
  centered?: boolean;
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
  centered = false,
  reverse = false,
}: PersonRowProps) {
  const className = [
    "person-row",
    centered || reverse ? "person-row--centered" : "",
    reverse ? "person-row--reverse" : "",
  ].filter(Boolean).join(" ");

  return (
    <article className={className}>
      <figure className="person-row__photo">
        <ImageReveal className="image-reveal-fill" x={reverse ? 24 : -24}>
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
            <Photo src={photo} alt={alt} width="400" height="520" loading="lazy" />
          </picture>
        ) : (
          <div className="media-placeholder person-row__placeholder">
            <span>[Photo: {name}]</span>
          </div>
        )}
        </ImageReveal>
      </figure>
      <RevealGroup className="person-row__copy">
        <Reveal as="p" className="eyebrow section-label">
          <span className="eyebrow-mark" />
          {label}
        </Reveal>
        <Reveal as="h3">{name}</Reveal>
        <Reveal className="person-row__bio">
          {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
      </RevealGroup>
    </article>
  );
}
