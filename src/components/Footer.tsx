import site from "@/data/site.json";

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark">AAR</span>
        <span className="brand-name">CONSTRUCTION</span>
      </a>
      <span>{site.footer}</span>
      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
    </footer>
  );
}
