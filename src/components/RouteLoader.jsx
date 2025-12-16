"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import LoadingSpinner from "./LoadingSpinner";

const RouteLoader = ({ children, minDelay = 1000 }) => {
  const pathname = usePathname();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(false);
    const timeout = setTimeout(() => {
      setShowContent(true);
    }, minDelay);

    return () => clearTimeout(timeout);
  }, [pathname, minDelay]);

  return showContent ? children : <LoadingSpinner />;
};

export default RouteLoader;
