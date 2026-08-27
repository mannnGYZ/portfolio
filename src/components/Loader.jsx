import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Cinematic loading sequence: counts 0→100, then wipes away with a
 * clip-path reveal + split-title exit. Calls onComplete when the reveal
 * animation has fully finished so the app can start scroll animations.
 */
export default function Loader({ onComplete }) {
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline();

    tl.to(counter, {
      val: 100,
      duration: 2.4,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(counter.val)),
    })
      .to(
        barRef.current,
        { scaleX: 1, duration: 2.4, ease: "power2.inOut" },
        "<"
      )
      .to(".loader-word", {
        yPercent: -110,
        duration: 0.9,
        ease: "power4.inOut",
        stagger: 0.06,
      })
      .to(
        rootRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.1,
          ease: "power4.inOut",
        },
        "-=0.4"
      )
      .set(rootRef.current, { display: "none" })
      .call(() => onComplete?.());

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="overflow-hidden">
          <p className="loader-word font-display text-[13vw] leading-[0.85] tracking-tightest2 text-paper xs:text-[11vw] sm:text-[7vw]">
            INDRA
          </p>
        </div>
        <div className="overflow-hidden">
          <p className="loader-word font-mono text-[10px] uppercase tracking-wide3 text-ash sm:text-xs">
            / Portfolio — Explore My World
          </p>
        </div>
      </div>

      <div className="absolute bottom-10 flex w-[70vw] max-w-md flex-col items-center gap-3 sm:bottom-14">
        <div className="h-px w-full overflow-hidden bg-line">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-paper"
          />
        </div>
        <span
          ref={countRef}
          className="font-mono text-xs tabular-nums tracking-wide2 text-ash"
        >
          {String(count).padStart(3, "0")}%
        </span>
      </div>
    </div>
  );
}
