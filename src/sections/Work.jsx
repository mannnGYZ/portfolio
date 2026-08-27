import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createRiseTransition } from "../lib/transitions";

gsap.registerPlugin(ScrollTrigger);

// Ganti gambar & data proyek di sini — satu objek per proyek.
const PROJECTS = [
  {
    id: "01",
    title: "MERIDIAN",
    category: "Brand Identity",
    year: "2025",
    image: "/images/work-01.jpg",
  },
  {
    id: "02",
    title: "GREYSCALE",
    category: "Editorial Design",
    year: "2024",
    image: "/images/work-02.jpg",
  },
  {
    id: "03",
    title: "ORBITAL",
    category: "Motion / Web",
    year: "2024",
    image: "/images/work-03.jpg",
  },
  {
    id: "04",
    title: "FRAGMENT",
    category: "Art Direction",
    year: "2023",
    image: "/images/work-04.jpg",
  },
  {
    id: "05",
    title: "PERIPHERY",
    category: "Digital Product",
    year: "2023",
    image: "/images/work-05.jpg",
  },
];

export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prevInner = document.querySelector("#about");
      createRiseTransition(sectionRef.current, prevInner);

      const track = trackRef.current;
      const cards = gsap.utils.toArray(".work-card");

      // Horizontal scroll pin — the section's signature scene
      const getScrollAmount = () => {
        return -(track.scrollWidth - window.innerWidth + 96);
      };

      const horizontal = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      // Reveal each card as it enters
      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelector(".work-image"),
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontal,
              start: "left 85%",
            },
          }
        );
      });

      return () => horizontal.scrollTrigger?.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scene scene-panel relative z-20 -mt-[10vh] overflow-hidden rounded-t-[2.5rem] bg-ink sm:rounded-t-[4rem]"
    >
      <div className="flex h-screen flex-col pt-[10vh]">
        <div className="mb-8 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-wide2 text-ash sm:px-10 sm:text-xs">
          <span>03 — Selected Work</span>
          <span>Scroll horizontally</span>
        </div>

        <h2 className="mb-8 px-6 font-display text-[11vw] leading-[0.85] text-paper sm:px-10 sm:text-[6vw]">
          SELECTED
          <br />
          WORK
        </h2>

        <div className="relative flex-1 overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full items-center gap-8 pl-6 pr-24 sm:gap-14 sm:pl-10"
          >
            {PROJECTS.map((p) => (
              <article
                key={p.id}
                className="work-card group relative w-[78vw] shrink-0 sm:w-[42vw] md:w-[34vw]"
              >
                <div className="work-image relative aspect-[4/5] overflow-hidden bg-panel">
                  <img
                    src={p.image}
                    alt={`${p.title} — ${p.category}`}
                    className="h-full w-full scale-105 object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 font-mono text-xs text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    View project →
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <span className="font-mono text-xs text-ash">{p.id}</span>
                    <h3 className="font-display text-2xl uppercase leading-none text-paper sm:text-3xl">
                      {p.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs uppercase tracking-wide text-bone">
                      {p.category}
                    </p>
                    <p className="font-mono text-xs text-ash">{p.year}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
