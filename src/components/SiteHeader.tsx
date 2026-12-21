import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import site from "@/data/site.json";
import { Button } from "@/components/Button";
import logo from "@/assets/logos/aar-logo-color.png";
import menuIcon from "@/assets/icons/menu.svg";

function Icon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      className={`mask-icon ${className}`}
      style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }}
      aria-hidden="true"
    />
  );
}

function NavLabel({ label }: { label: string }) {
  return (
    <span className="nav-label">
      <span className="nav-label-text">{label}</span>
      <span className="nav-label-bold-sizer" aria-hidden="true">{label}</span>
    </span>
  );
}

const focusableSelector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousPathname = useRef(pathname);

  const navHref = (href: string) => (
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href
  );
  const closeMenu = useCallback(() => {
    menuToggleRef.current?.focus();
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      closeMenu();
    }
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = Array.from(
        overlayRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const focusIsInside = overlayRef.current?.contains(document.activeElement) ?? false;

      if (!firstElement || !lastElement) {
        event.preventDefault();
      } else if (event.shiftKey && (!focusIsInside || document.activeElement === firstElement)) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (!focusIsInside || document.activeElement === lastElement)) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuToggleRef.current?.focus();
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header-shell">
        <div className="utility-bar">
          <div className="utility-content eyebrow">
            <span>{site.utility.label}</span>
            <div className="utility-contact">
              <a href={`tel:${site.utility.phoneHref}`}>{site.utility.phone}</a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${site.utility.email}`}>{site.utility.email}</a>
            </div>
          </div>
        </div>
        <div className="site-header">
          <div className="header-content">
            <Link className="header-logo" to="/" aria-label="AAR Construction home">
              <img src={logo} alt="AAR Construction" width="104" height="44" />
            </Link>
            <nav className="desktop-nav" aria-label="Main">
              {site.navigation.map((item) => (
                item.href === "/professionals" || item.href === "/portfolio" || item.href === "/residential" || item.href === "/commercial" || item.href === "/about" || item.href === "/contact" ? (
                  <NavLink
                    className="site-nav-link"
                    end
                    to={item.href}
                    key={item.label}
                  >
                    <NavLabel label={item.label} />
                    <span className="nav-link-rule" aria-hidden="true" />
                  </NavLink>
                ) : (
                  <a
                    className="site-nav-link"
                    href={navHref(item.href)}
                    key={item.label}
                  >
                    <NavLabel label={item.label} />
                    <span className="nav-link-rule" aria-hidden="true" />
                  </a>
                )
              ))}
            </nav>
            <Button asChild className="inquiry-button btn-primary">
              <Link to="/contact">
                Inquiries <span className="button-arrow" aria-hidden="true">→</span>
              </Link>
            </Button>
            <button
              ref={menuToggleRef}
              className="mobile-menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-overlay"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="eyebrow">Menu</span>
              <Icon src={menuIcon} className="menu-icon" />
            </button>
          </div>
        </div>

        <div
          className={`mobile-menu-overlay${menuOpen ? " is-open" : ""}`}
          id="mobile-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal={menuOpen || undefined}
          aria-label="Main menu"
          aria-hidden={!menuOpen}
        >
          <div className="mobile-menu-top">
            <Link className="mobile-menu-logo" to="/" onClick={closeMenu} aria-label="AAR Construction home">
              <img src={logo} alt="AAR Construction" width="85" height="36" />
            </Link>
            <button
              ref={closeButtonRef}
              className="mobile-menu-close eyebrow"
              type="button"
              onClick={closeMenu}
            >
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav className="mobile-menu-links" aria-label="Main">
            {site.navigation.map((item) => (
              item.href === "/professionals" || item.href === "/portfolio" || item.href === "/residential" || item.href === "/commercial" || item.href === "/about" || item.href === "/contact" ? (
                <NavLink
                  className="mobile-menu-link"
                  end
                  to={item.href}
                  key={item.label}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                </NavLink>
              ) : (
                <a
                  className="mobile-menu-link"
                  href={navHref(item.href)}
                  key={item.label}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                </a>
              )
            ))}
          </nav>
          <div className="mobile-menu-bottom">
            <Button asChild className="mobile-inquiry-button btn-primary">
              <Link to="/contact" onClick={closeMenu}>
                Inquiries <span className="button-arrow" aria-hidden="true">→</span>
              </Link>
            </Button>
            <a className="mobile-call-link" href={`tel:${site.utility.phoneHref}`} onClick={closeMenu}>
              Call AAR · {site.utility.phone}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
