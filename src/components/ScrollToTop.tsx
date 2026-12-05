import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Start each newly opened page at the top. Back/forward (POP) keeps the
 * browser's own scroll restoration.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const navType = useNavigationType();
  useEffect(() => {
    if (navType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navType]);
  return null;
}
