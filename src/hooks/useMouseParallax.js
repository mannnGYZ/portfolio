import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Subtle desktop-only mouse parallax. Attach the returned ref to a container;
 * any descendant with [data-parallax="depth"] (e.g. data-parallax="0.4") gets
 * quickJS-eased translate/rotate based on pointer position relative to center.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
export function useMouseParallax() {
  const containerRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced || !containerRef.current) return;

    const el = containerRef.current;
    const targets = Array.from(el.querySelectorAll("[data-parallax]"));
    if (!targets.length) return;

    const setters = targets.map((t) => {
      const depth = parseFloat(t.dataset.parallax || "0.3");
      return {
        el: t,
        depth,
        x: gsap.quickTo(t, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(t, "y", { duration: 1.1, ease: "power3.out" }),
        rot: gsap.quickTo(t, "rotate", { duration: 1.4, ease: "power3.out" }),
      };
    });

    function handleMove(e) {
      const { innerWidth, innerHeight } = window;
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      setters.forEach(({ depth, x, y, rot }) => {
        x(nx * 60 * depth);
        y(ny * 40 * depth);
        rot(nx * 4 * depth);
      });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return containerRef;
}
