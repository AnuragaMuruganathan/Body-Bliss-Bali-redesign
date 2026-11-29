"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { navItems, whatsappUrl, type SectionId } from "@/lib/site-data";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const menuCheckboxRef = useRef<HTMLInputElement>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenu = () => {
    if (menuCheckboxRef.current) menuCheckboxRef.current.checked = false;
    setMenuOpen(false);
  };

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * 0.35;
        let current: SectionId = "home";

        for (const item of navItems) {
          const section = document.getElementById(item.id);
          if (section && section.offsetTop <= marker) current = item.id;
        }

        if (
          window.location.hash === "#philosophy" &&
          current !== "community" &&
          current !== "contact"
        ) {
          current = "philosophy";
        }

        if (
          window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 4 &&
          window.location.hash !== "#community"
        ) {
          current = "contact";
        }

        setActiveSection((previous) =>
          previous === current ? previous : current,
        );
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const updateActiveFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (navItems.some((item) => item.id === hash)) {
        setActiveSection(hash as SectionId);
      }
    };

    updateActiveFromHash();
    window.addEventListener("hashchange", updateActiveFromHash);
    return () => window.removeEventListener("hashchange", updateActiveFromHash);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuCheckboxRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(
    () => () => {
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    },
    [],
  );

  const navigateToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    event.preventDefault();
    setActiveSection(id);
    if (navigationTimer.current) clearTimeout(navigationTimer.current);

    const delay = menuOpen ? 200 : 0;
    closeMenu();
    navigationTimer.current = setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;

      const header = document.querySelector<HTMLElement>(".site-header");
      const top = Math.max(
        0,
        target.getBoundingClientRect().top +
          window.scrollY -
          (header?.offsetHeight ?? 0),
      );
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.focus({ preventScroll: true });

      if (reduceMotion) {
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, top);
        root.style.scrollBehavior = previousBehavior;
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }

      if (window.location.hash !== `#${id}`) {
        window.history.pushState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#${id}`,
        );
      }
    }, delay);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className={`site-header${menuOpen ? " is-open" : ""}`}>
        <div className="header-inner shell">
          <a
            className="brand"
            href="#home"
            aria-label="Body Bliss Bali, home"
            onClick={(event) => navigateToSection(event, "home")}
          >
            <span className="brand-name">Body Bliss Bali</span>
            <span className="brand-detail">Pilates Community</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={activeSection === item.id ? "active" : undefined}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={(event) => navigateToSection(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="header-cta"
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
          >
            Enquire now
            <ArrowUpRight />
          </a>

          <div className="menu-control">
            <input
              ref={menuCheckboxRef}
              className="menu-checkbox"
              id="navigation-menu-toggle"
              type="checkbox"
              aria-label="Show navigation menu"
              aria-controls="mobile-navigation"
              onChange={(event) => setMenuOpen(event.currentTarget.checked)}
            />
            <label className="menu-toggle" htmlFor="navigation-menu-toggle">
              <span />
              <span />
            </label>
          </div>
        </div>

        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-inner shell">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : undefined}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={(event) => navigateToSection(event, item.id)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="button button-primary mobile-book"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Enquire on WhatsApp
              <ArrowUpRight />
            </a>
          </div>
        </nav>

        <noscript>
          <nav className="noscript-nav shell" aria-label="Navigation without JavaScript">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href={whatsappUrl()}>Enquire on WhatsApp</a>
          </nav>
        </noscript>
      </header>
    </>
  );
}
