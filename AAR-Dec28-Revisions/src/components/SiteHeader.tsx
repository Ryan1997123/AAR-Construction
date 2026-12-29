import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import site from "@/data/site.json";
import { Button } from "@/components/Button";
import logo from "@/assets/logos/aar-logo-color.png";
import whiteLogo from "@/assets/logos/aar-logo-white.webp";
import whiteLogoFallback from "../../aar-home-assets/logos/aar-logo-white.png";
import menuIcon from "@/assets/icons/menu.svg";
import { SITE } from "@/config/site";
import { motion } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";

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
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const reducedMotion = useReducedMotionPreference();
  const { pathname } = useLocation();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = Math.max(0, window.scrollY);
      setScrolled(current > 0);
      if (menuOpen || current <= 120 || current < previous) setHeaderHidden(false);
      else if (current > previous) setHeaderHidden(true);
      previous = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (overlayRef.current) overlayRef.current.inert = !menuOpen;
    if (menuOpen) setHeaderHidden(false);
  }, [menuOpen]);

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
      if (menuOpen) closeMenu();
    }
  }, [pathname, menuOpen, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let focusFrame = requestAnimationFrame(() => {
      focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    });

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
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuToggleRef.current?.focus();
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header-shell${headerHidden && !menuOpen ? " site-header-shell--hidden" : ""}`}>
        <motion.div
          className={`site-header${scrolled ? " site-header--scrolled" : ""}`}
          animate={{ y: headerHidden && !menuOpen ? "-100%" : "0%" }}
          initial={false}
          transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE }}
          onFocusCapture={() => setHeaderHidden(false)}
          style={{ pointerEvents: headerHidden && !menuOpen ? "none" : "auto" }}
        >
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
                    {({ isActive }) => (
                      <>
                        <NavLabel label={item.label} />
                        <span className="nav-link-rule" aria-hidden="true">
                          {isActive && <motion.span className="nav-link-underline" layoutId={reducedMotion ? undefined : "nav-underline"} transition={{ duration: 0.35, ease: EASE }} />}
                        </span>
                      </>
                    )}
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
            <div className="header-actions">
              <a className="header-phone" href={SITE.phone.href}>{SITE.phone.display}</a>
              <Button asChild className="inquiry-button btn-primary">
                <Link to="/contact">
                  Inquiries <span className="button-arrow" aria-hidden="true">→</span>
                </Link>
              </Button>
            </div>
            <div className="mobile-header-actions">
            <Button asChild className="header-inquiry-button btn-primary">
              <Link to="/contact">Inquiries</Link>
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
        </motion.div>

        <motion.div
          className="mobile-menu-overlay"
          id="mobile-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal={menuOpen || undefined}
          aria-label="Main menu"
          aria-hidden={!menuOpen}
          initial={false}
          animate={{
            clipPath: menuOpen ? "inset(0% 0 0 0)" : "inset(0 0 100% 0)",
            visibility: menuOpen ? "visible" : "hidden",
          }}
          transition={{
            clipPath: { duration: reducedMotion ? 0 : menuOpen ? 0.5 : 0.3, ease: EASE },
            visibility: { delay: reducedMotion || menuOpen ? 0 : 0.3 },
          }}
        >
          <div className="mobile-menu-top">
            <Link className="mobile-menu-logo" to="/" onClick={closeMenu} aria-label="AAR Construction home">
              <picture>
                <source type="image/webp" srcSet={whiteLogo} />
                <img src={whiteLogoFallback} alt="AAR Construction" width="492" height="230" />
              </picture>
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
          <motion.nav
            className="mobile-menu-links"
            aria-label="Main"
            initial={false}
            animate={menuOpen ? "open" : "closed"}
            variants={{
              open: { transition: { staggerChildren: reducedMotion ? 0 : 0.05 } },
              closed: { transition: { staggerChildren: reducedMotion ? 0 : 0.03, staggerDirection: -1 } },
            }}
          >
            {site.navigation.map((item) => (
              item.href === "/professionals" || item.href === "/portfolio" || item.href === "/residential" || item.href === "/commercial" || item.href === "/about" || item.href === "/contact" ? (
                <NavLink
                  className="mobile-menu-link"
                  end
                  to={item.href}
                  key={item.label}
                  onClick={closeMenu}
                >
                  <motion.span variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -8 } }} transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE }}>{item.label}</motion.span>
                </NavLink>
              ) : (
                <a
                  className="mobile-menu-link"
                  href={navHref(item.href)}
                  key={item.label}
                  onClick={closeMenu}
                >
                  <motion.span variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -8 } }} transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE }}>{item.label}</motion.span>
                </a>
              )
            ))}
          </motion.nav>
          <div className="mobile-menu-bottom">
            <Button asChild className="mobile-inquiry-button btn-primary">
              <Link to="/contact" onClick={closeMenu}>
                Inquiries <span className="button-arrow" aria-hidden="true">→</span>
              </Link>
            </Button>
            <a className="mobile-call-link" href={SITE.phone.href} onClick={closeMenu}>
              Call AAR · {SITE.phone.display}
            </a>
          </div>
        </motion.div>
      </header>
    </>
  );
}
