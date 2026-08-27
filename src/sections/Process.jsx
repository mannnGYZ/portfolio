import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createRiseTransition } from "../lib/transitions";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    label: "DISCOVER",
    desc: "Menggali konteks, audiens, dan batasan proyek sebelum satu piksel pun dibuat.",
  },
  {
    label: "EXPLORE",
    desc: "Eksperimen bentuk, mood, dan arah visual secara luas — tanpa takut salah.",
  },
  {
    label: "DESIGN",
    desc: "Menyaring eksplorasi menjadi sistem visual yang koheren dan bertujuan.",
  },
  {
    label: "BUILD",
    desc: "Menerjemahkan desain menjadi kode dan interaksi yang presisi dan hidup.",
  },
  {
    label: "LAUNCH",
    desc: "Merilis, mengukur, dan menyempurnakan berdasarkan respons nyata.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const stageRefs = useRef([]);
  const lineRef = useRef(null);
  stageRefs.current = [];

  const addStageRef = (el) => {
    if (el && !stageRefs.current.includes(el)) stageRefs.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prevInner = document.querySelector("#skills");
      createRiseTransition(sectionRef.current, prevInner);

      const stages = stageRefs.current;
      const n = stages.length;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${n * 60}%`,
          scrub: 0.6,
          pin: true,
        },
      });

      gsap.set(lineRef.current, { scaleY: 0, transformOrigin: "top center" });
      tl.to(lineRef.current, { scaleY: 1, ease: "none" }, 0);

      stages.forEach((stage, i) => {
        const seg = 1 / n;
        const start = i * seg;

        tl.to(
          stage,
          { opacity: 1, scale: 1, color: "#f3f2ee", duration: seg * 0.6, ease: "power2.out" },
          start
        );
        if (i > 0) {
          tl.to(
            stages[i - 1],
            { opacity: 0.3, scale: 0.94, color: "#8a8a85", duration: seg * 0.6, ease: "power2.out" },
            start
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="scene scene-panel relative z-40 -mt-[10vh] overflow-hidden rounded-t-[2.5rem] bg-ink sm:rounded-t-[4rem]"
    >
      <div className="flex h-screen flex-col justify-center px-6 pt-[8vh] sm:px-10">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wide2 text-ash sm:text-xs">
          <span>05 — Process</span>
          <span>From idea to launch</span>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Progress line + stage labels */}
          <div className="relative flex gap-6 md:col-span-6">
            <div className="relative w-px shrink-0 bg-line">
              <div
                ref={lineRef}
                className="absolute inset-x-0 top-0 h-full w-px bg-paper"
              />
            </div>
            <div className="flex flex-col gap-8 sm:gap-10">
              {STAGES.map((s, i) => (
                <div
                  key={s.label}
                  ref={addStageRef}
                  className="flex items-baseline gap-4 opacity-30 text-ash"
                  style={{ transformOrigin: "left center" }}
                >
                  <span className="font-mono text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[9vw] uppercase leading-none sm:text-[3.4vw]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Static supporting descriptions */}
          <div className="flex flex-col gap-8 md:col-span-5 md:col-start-8">
            {STAGES.map((s) => (
              <p
                key={s.label}
                className="border-t border-line pt-4 font-body text-sm leading-relaxed text-ash sm:text-base"
              >
                <span className="text-bone">{s.label}.</span> {s.desc}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
