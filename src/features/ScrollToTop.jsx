"use client";
// components/ScrollToTop.jsx
import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "./ScrollToTop.css";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const ticking = useRef(false);
  const pathname = usePathname();

  // Show/hide button on scroll (optimized, no state spam)
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const next = window.scrollY > 300;
        setVisible((prev) => (prev !== next ? next : prev));
        ticking.current = false;
      });
    };

    onScroll(); // set initial state
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll to top on route change (UX polish)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }, [pathname]);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    visible && (
      <button
        className="scroll-to-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <i className="bi bi-arrow-up" aria-hidden="true"></i>
      </button>
    )
  );
};

export default ScrollToTop;
