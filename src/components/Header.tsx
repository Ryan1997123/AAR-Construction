import { useState } from "react";
import site from "@/data/site.json";
import { Button } from "@/components/Button";
import logo from "@/assets/logos/aar-logo-color.png";
import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import chevronIcon from "@/assets/icons/chevron-down.svg";
import menuIcon from "@/assets/icons/menu.svg";

function Icon({ src, label }: { src: string; label?: string }) {
  return (
    <span
      className="mask-icon"
      style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    />
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="utility-bar">
        <div className="site-container utility-content eyebrow">
          <span>{site.utility.label}</span>
          <div className="utility-contact">
            <a href={`tel:${site.utility.phoneHref}`}>{site.utility.phone}</a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${site.utility.email}`}>{site.utility.email}</a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-content">
          <a className="header-logo" href="#home" aria-label="AAR Construction home">
            <img src={logo} alt="AAR Construction" width="104" height="44" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {site.navigation.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
                {item.dropdown && <Icon src={chevronIcon} />}
              </a>
            ))}
          </nav>
          <Button asChild className="inquiry-button">
            <a href={`mailto:${site.utility.email}`}>
              Inquiries <Icon src={arrowIcon} />
            </a>
          </Button>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <Icon src={menuIcon} />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {site.navigation.map((item) => (
              <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${site.utility.email}`} onClick={() => setMenuOpen(false)}>
              Inquiries <Icon src={arrowIcon} />
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
