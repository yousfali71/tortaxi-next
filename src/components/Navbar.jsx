"use client";
import React, { useState, useEffect, useCallback, useRef, memo } from "react";
import {
  BrandLogo,
  NavLinks,
  LanguageSwitcher,
  MobileToggle,
  AvatarDropdown,
} from "../features/navbar";
import styles from "../features/navbar/Navbar.module.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSmall, setIsSmall] = useState(
    typeof window !== "undefined" ? window.innerWidth < 992 : true
  );

  const collapseRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < 992);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const focusToggleButton = () => {
    const btn =
      toggleBtnRef.current ||
      document.querySelector('[aria-controls="mainNav"]');
    if (btn && typeof btn.focus === "function") btn.focus();
  };

  const toggleNavbar = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      // when closing on small screens, ensure focus leaves the collapsing region
      if (!next && isSmall) {
        const navEl = collapseRef.current;
        if (navEl && navEl.contains(document.activeElement)) {
          focusToggleButton();
        }
      }
      return next;
    });
  }, [isSmall]);

  const closeOnNav = useCallback(() => {
    if (window.innerWidth < 992) {
      const navEl = collapseRef.current;
      if (navEl && navEl.contains(document.activeElement)) {
        focusToggleButton();
      }
      setIsOpen(false);
    }
  }, []);

  // Transition-safe a11y: inert immediately; aria-hidden after transition ends
  useEffect(() => {
    const el = collapseRef.current;
    if (!el) return;

    const applyAriaHiddenAfterTransition = () => {
      // just in case focus slipped inside
      if (el.contains(document.activeElement)) focusToggleButton();
      el.setAttribute("aria-hidden", "true");
      el.removeEventListener("transitionend", applyAriaHiddenAfterTransition);
    };

    if (isSmall) {
      if (isOpen) {
        // OPEN: must be perceivable & focusable for AT
        el.inert = false;
        el.removeAttribute("aria-hidden");
      } else {
        // CLOSED: block focus immediately so warning can't happen
        el.inert = true;
        // keep it visible for CSS animation; only mark aria-hidden AFTER the slide-up ends
        el.removeAttribute("aria-hidden");
        el.addEventListener("transitionend", applyAriaHiddenAfterTransition);
        // fallback timer in case transitionend doesn't fire
        const t = setTimeout(applyAriaHiddenAfterTransition, 600);
        return () => {
          el.removeEventListener(
            "transitionend",
            applyAriaHiddenAfterTransition
          );
          clearTimeout(t);
        };
      }
    } else {
      // Desktop: always available, no collapse semantics
      el.inert = false;
      el.removeAttribute("aria-hidden");
    }
  }, [isOpen, isSmall]);

  return (
    <header>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <nav
        className={`navbar navbar-expand-lg bg-black ${styles.navbar}`}
        aria-label="Primary"
        itemScope
        itemType="https://schema.org/SiteNavigationElement"
      >
        <div className="container d-flex justify-content-between align-items-center">
          <BrandLogo onClick={closeOnNav} />

          {/* Mobile controls */}
          <div className="d-lg-none d-flex align-items-center gap-2 py-1">
            <div className={styles.iconWrap}>
              <AvatarDropdown />
            </div>
            <div className={styles.iconWrap}>
              <LanguageSwitcher color="white" />
            </div>
            <div className={styles.iconWrap}>
              <MobileToggle
                isOpen={isOpen}
                onClick={toggleNavbar}
                controlsId="mainNav"
                // expose the button node to focusToggleButton
                buttonRef={toggleBtnRef}
              />
            </div>
          </div>

          {/* Collapsible menu (kept in DOM for transitions) */}
          <div
            id="mainNav"
            ref={collapseRef}
            className={`navbar-collapse ${styles.collapse} ${
              isOpen ? styles.show : ""
            }`}
            // NOTE: we do NOT bind aria-hidden/inert here so animations stay smooth.
            // They are managed imperatively in the effect above to avoid the warning.
          >
            <NavLinks onClick={closeOnNav} />

            <div className="d-none d-lg-flex align-items-center gap-3 ms-auto">
              <AvatarDropdown />
              <LanguageSwitcher color="white" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default memo(Navbar);
