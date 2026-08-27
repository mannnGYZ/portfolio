import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Marquee({
  items = [],
  direction = "left",
  speed = 40,
  className = "",
  separator = "—",
}) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: direction === "left" ? -distance : distance,
      duration: speed,
      ease: "none",
      repeat: -1,
    });
    return () => tween.kill();
  }, [direction, speed]);

  const content = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="marquee-track">
        {content.map((item, i) => (
          <span
            key={i}
            className="font-display shrink-0 whitespace-nowrap px-6 text-[inherit] leading-none"
          >
            {item}
            <span className="mx-6 inline-block align-middle text-ash">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
