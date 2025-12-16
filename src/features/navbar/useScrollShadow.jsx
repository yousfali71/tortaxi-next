// src/components/Navbar/useScrollShadow.jsx
import { useEffect, useState, useRef } from "react";

/** Adds shadow after threshold px; only updates when boolean actually changes. */
export default function useScrollShadow(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const next = window.scrollY > threshold;
        setScrolled((prev) => (prev !== next ? next : prev));
        ticking.current = false;
      });
    };
    onScroll(); // initial
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
