import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { PageLoader } from "./PageLoader";

export function NavigationProgress() {
  const location = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setIsNavigating(true);
    const timeout = setTimeout(() => setIsNavigating(false), 300);

    return () => clearTimeout(timeout);
  }, [location.pathname]);

  if (!isNavigating) return null;

  return <PageLoader />;
}
