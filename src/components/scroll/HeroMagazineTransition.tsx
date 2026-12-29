import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type HeroMagazineTransitionProps = {
  hero: ReactNode;
  children: ReactNode;
};

export default function HeroMagazineTransition({
  hero,
  children,
}: HeroMagazineTransitionProps) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [height, setHeight] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useLayoutEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMode = () => {
      setEnabled(!reduceMotion && !motionQuery.matches);
    };

    updateMode();
    motionQuery.addEventListener("change", updateMode);

    return () => {
      motionQuery.removeEventListener("change", updateMode);
    };
  }, [reduceMotion]);

  useLayoutEffect(() => {
    if (!enabled) {
      setHeight(0);
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    const measure = () => {
      setHeight(panel.offsetHeight);
      setScrollY(window.scrollY);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(panel);

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [enabled]);

  if (!enabled) {
    return (
      <>
        {hero}
        {children}
      </>
    );
  }

  const safeHeight = Math.max(height, 1);
  const progress = Math.min(Math.max(scrollY / safeHeight, 0), 1);
  const lift = -progress * safeHeight * 0.28;

  return (
    <>
      <div className="relative" style={{ height: height ? height * 2 : undefined }}>
        <div className="sticky top-0 z-10">
          <motion.div
            ref={panelRef}
            className="relative bg-[#050505]"
            style={{ y: height ? lift : 0 }}
          >
            {hero}
          </motion.div>
        </div>
      </div>

      <div
        className="relative z-30 bg-[#050505] shadow-[0_-28px_70px_rgba(0,0,0,0.55)]"
        style={{ marginTop: height ? -height : undefined }}
      >
        {children}
      </div>
    </>
  );
}
