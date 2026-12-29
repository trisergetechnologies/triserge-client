import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", 
    });

    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const section = target.closest("section") ?? target;
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - headerHeight,
        left: 0,
        behavior: "instant",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
