import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Marquee from "../components/Marquee";
import { createRiseTransition } from "../lib/transitions";

gsap.registerPlugin(ScrollTrigger);

const ROW_A = ["ART DIRECTION", "MOTION", "TYPOGRAPHY"];
const ROW_B = ["BRAND SYSTEMS", "3D", "INTERACTION"];
const ROW_C = ["EDITORIAL", "WEBGL", "PROTOTYPING"];

const CAPABILITIES = [
  { label: "Design", value: "95" },
  { label: "Motion", value: "90" },
  { label: "Code", value: "78" },
  { label: "Strategy", value: "84" },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const rowsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prevInner = document.querySelector("#work");
      createRiseTransition(sectionRef.current, prevInner);

      // Skew rows based on scroll velocity for a kinetic, experimental feel
      const proxy = { skew: 0 };
      const skewSetter = gsap.quickTo(".skills-row", "skewX", {
        duration: 0.7,
        ease: "power3.out",
      });
      let lastScroll = window.scrollY;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const clamped = gsap.utils.clamp(-8, 8, velocity / 350);
          skewSetter(clamped);
        },
      });

      // Bars grow in on scroll
      gsap.fromTo(
        ".capability-bar",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.12,
          transformOrigin: "left center",
          scrollTrigger: { trigger: ".capabilities", start: "top 75%" },
        }
      );

      gsap.fromTo(
        ".skills-heading .split-line",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".skills-heading", start: "top 85%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="scene scene-panel relative z-30 -mt-[10vh] overflow-hidden rounded-t-[2.5rem] bg-ink py-[14vh] sm:rounded-t-[4rem]"
    >
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="mb-16 flex items-center justify-between font-mono text-[10px] uppercase tracking-wide2 text-ash sm:text-xs">
          <span>04 — Skills</span>
          <span>Capabilities</span>
        </div>

        <h2 className="skills-heading mb-16 font-display text-[11vw] leading-[0.85] text-paper sm:text-[6vw]">
          <span className="overflow-hidden block"><span className="split-line block">WHAT I</span></span>
          <span className="overflow-hidden block text-ash"><span className="split-line block">BRING TO THE TABLE</span></span>
        </h2>

        <div className="capabilities mb-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CAPABILITIES.map((c) => (
            <div key={c.label} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-wide2 text-ash">
                <span>{c.label}</span>
                <span className="text-paper">{c.value}%</span>
              </div>
              <div className="h-px w-full bg-line">
                <div
                  className="capability-bar h-full bg-paper"
                  style={{ width: `${c.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experimental typography marquee stack */}
      <div ref={rowsRef} className="flex flex-col gap-2 sm:gap-4">
        <div className="skills-row border-y border-line py-3 font-display text-[9vw] uppercase leading-none text-paper sm:text-[6vw]">
          <Marquee items={ROW_A} direction="left" speed={22} />
        </div>
        <div
          className="skills-row border-b border-line py-3 font-display text-[9vw] uppercase italic leading-none text-ash sm:text-[6vw]"
          style={{ WebkitTextStroke: "1px #f3f2ee", color: "transparent" }}
        >
          <Marquee items={ROW_B} direction="right" speed={30} />
        </div>
        <div className="skills-row border-b border-line py-3 font-display text-[9vw] uppercase leading-none text-paper sm:text-[6vw]">
          <Marquee items={ROW_C} direction="left" speed={18} />
        </div>
      </div>
    </section>
  );
}
