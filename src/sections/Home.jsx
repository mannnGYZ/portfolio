import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useMouseParallax } from "../hooks/useMouseParallax";

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// Ganti foto utama di sini. Satu baris ini mengontrol seluruh visual HOME —
// gunakan foto diri / karya / visual pilihanmu sendiri (bukan ilustrasi AI).
// ---------------------------------------------------------------------------
const HERO_IMAGE = "https://i.pinimg.com/736x/dc/87/81/dc878159e58ad677b3c43ac686ba530c.jpg";

export default function Home() {
  const sectionRef = useRef(null);
  const parallaxRef = useMouseParallax();
  const wordExploreRef = useRef(null);
  const wordMyRef = useRef(null);
  const wordWorldRef = useRef(null);
  const photoWrapRef = useRef(null);
  const photoImgRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ---- Cinematic entrance (plays right after loader) --------------
      const intro = gsap.timeline({ delay: 0.15 });

      intro
        .fromTo(
          photoWrapRef.current,
          { clipPath: "inset(45% 45% 45% 45%)", scale: 1.15 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.6, ease: "power4.out" }
        )
        .fromTo(
          [wordExploreRef.current, wordMyRef.current, wordWorldRef.current],
          { yPercent: 120 },
          { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.08 },
          "-=1.15"
        )
        .fromTo(
          ".home-deco",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1, ease: "power3.out", stagger: 0.05 },
          "-=0.9"
        )
        .fromTo(
          captionRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.6"
        );

      // ---- Pinned kinetic scroll sequence -------------------------------
      const kinetic = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=120%",
          scrub: 0.7,
          pin: true,
          pinSpacing: true,
        },
      });

      kinetic
        .to(wordExploreRef.current, { xPercent: -60, opacity: 0.15, ease: "none" }, 0)
        .to(wordWorldRef.current, { xPercent: 60, opacity: 0.15, ease: "none" }, 0)
        .to(wordMyRef.current, { yPercent: -30, opacity: 0.2, ease: "none" }, 0)
        .to(
          photoImgRef.current,
          { scale: 1.28, yPercent: -8, ease: "none" },
          0
        )
        .to(photoWrapRef.current, { yPercent: -6, ease: "none" }, 0)
        .to(".home-orbit", { rotate: 70, ease: "none" }, 0)
        .to(".home-grid", { opacity: 0.4, ease: "none" }, 0)
        .to(captionRef.current, { opacity: 0, y: -20, ease: "none" }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="scene relative z-0 flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="home-content relative flex h-full w-full items-center justify-center">
      <div ref={parallaxRef} className="absolute inset-0">
        {/* Background grid — supporting structure, not the focal point */}
        <div
          className="home-grid absolute inset-0 opacity-[0.16]"
          data-parallax="0.15"
          style={{
            backgroundImage:
              "linear-gradient(rgba(243,242,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(243,242,238,0.5) 1px, transparent 1px)",
            backgroundSize: "6.25vw 6.25vw",
          }}
        />

        {/* Orbit rings — abstract supporting shape */}
        <svg
          className="home-deco home-orbit absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 opacity-30"
          data-parallax="0.5"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="198" stroke="#f3f2ee" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="150" stroke="#f3f2ee" strokeWidth="0.5" strokeDasharray="2 6" />
          <circle cx="200" cy="200" r="2" fill="#f3f2ee" />
        </svg>

        {/* Diagonal line accents */}
        <div
          className="home-deco absolute left-[8%] top-[18%] h-[26vh] w-px bg-line"
          data-parallax="0.7"
        />
        <div
          className="home-deco absolute bottom-[14%] right-[10%] h-[20vh] w-px bg-line"
          data-parallax="0.9"
        />
      </div>

      {/* Central photo — the visual anchor of the composition */}
      <div
        ref={photoWrapRef}
        data-parallax="0.25"
        className="relative z-[15] h-[58vh] w-[46vw] max-w-[560px] overflow-hidden xs:h-[46vh] xs:w-[78vw] sm:h-[52vh] sm:w-[60vw] md:w-[42vw]"
        style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      >
        <img
          ref={photoImgRef}
          src={HERO_IMAGE}
          alt="Foto utama portofolio — karya/visual pilihan Indra"
          className="h-full w-full scale-110 object-cover grayscale"
          style={{ filter: "grayscale(1) contrast(1.08)" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/10" />
        <div className="pointer-events-none absolute inset-0 border border-line" />
      </div>

      {/* Kinetic headline — spans edge to edge, overlaps the photo */}
      <div className="pointer-events-none absolute inset-0 z-[20] flex flex-col justify-between px-[3vw] py-[9vh] xs:py-[7vh]">
        <div className="overflow-hidden">
          <h1
            ref={wordExploreRef}
            className="font-display text-[16vw] font-medium leading-[0.82] text-paper xs:text-[19vw] sm:text-[15vw] md:text-[13vw]"
          >
            EXPLORE
          </h1>
        </div>

        <div className="flex items-end justify-between">
          <div className="overflow-hidden">
            <h1
              ref={wordMyRef}
              className="relative z-[5] font-display text-[16vw] font-medium leading-[0.82] text-paper/80 mix-blend-difference xs:text-[19vw] sm:text-[15vw] md:text-[13vw]"
            >
              MY
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              ref={wordWorldRef}
              className="font-display text-right text-[16vw] font-medium leading-[0.82] text-paper xs:text-[19vw] sm:text-[15vw] md:text-[13vw]"
            >
              WORLD
            </h1>
          </div>
        </div>
      </div>

      {/* Caption / scroll cue */}
      <div
        ref={captionRef}
        className="absolute inset-x-0 bottom-6 z-30 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-wide2 text-ash sm:px-10 sm:text-xs"
      >
        <span>Indra — Visual&nbsp;/&nbsp;Design</span>
        <span className="hidden sm:inline">01 — Home</span>
        <span className="flex items-center gap-2">
          Scroll
          <span className="inline-block h-8 w-px animate-pulse bg-ash" />
        </span>
      </div>
      </div>
    </section>
  );
}
