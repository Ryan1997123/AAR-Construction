import { Link } from "react-router-dom";

export function ProjectCaption({
  index,
  title,
  meta,
  link,
}: {
  index: string;
  title: string;
  meta: string;
  link?: { to: string; label: string };
}) {
  return (
    <div className="res-project-caption">
      <span className="project-card__index">{index}</span>
      <div className="res-project-caption__details">
        <h3>{title}</h3>
        <p className="eyebrow">{meta}</p>
      </div>
      {link && (
        <Link className="text-link res-project-caption__link" to={link.to}>
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
