import site from "@/data/site.json";
import { Button } from "@/components/Button";

const navigation = [
  { label: "What we do", href: "#services" },
  { label: "Our approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
];

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="AAR Construction home">
        <span className="brand-mark">AAR</span>
        <span className="brand-name">CONSTRUCTION</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <Button asChild variant="link" className="header-cta">
        <a href={`mailto:${site.contact.email}`}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </Button>
    </header>
  );
}
