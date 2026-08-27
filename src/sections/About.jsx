import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Marquee from "../components/Marquee";
import { createRiseTransition } from "../lib/transitions";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 7, suffix: "+", label: "Tahun berkarya" },
  { value: 48, suffix: "", label: "Proyek selesai" },
  { value: 12, suffix: "", label: "Klien & studio" },
];

const SKILLS = [
  "Art Direction",
  "Motion Design",
  "Editorial Layout",
  "Brand Systems",
  "Interaction Design",
  "3D Exploration",
];

export default function About() {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);
  const numbersRef = useRef([]);
  numbersRef.current = [];

  const addNumberRef = (el) => {
    if (el && !numbersRef.current.includes(el)) numbersRef.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prevInner = document.querySelector(".home-content");
      createRiseTransition(sectionRef.current, prevInner);

      // Split text reveal for the story paragraph
      gsap.fromTo(
        ".about-line",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: ".about-story",
            start: "top 75%",
          },
        }
      );

      // Big number count-up
      numbersRef.current.forEach((el, i) => {
        const target = STATS[i].value;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = Math.round(counter.val) + STATS[i].suffix;
          },
        });
      });

      // Philosophy pinned pull-quote scale-in
      gsap.fromTo(
        ".about-quote",
        { scale: 0.85, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-quote",
            start: "top 90%",
            end: "top 40%",
            scrub: 0.6,
          },
        }
      );

      // Asymmetric skill list stagger-in
      gsap.fromTo(
        ".about-skill",
        { xPercent: -12, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".about-skills", start: "top 78%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
    className="scene scene-panel relative z-10 rounded-t-none bg-ink pb-[14vh] sm:-mt-[20vh] [clip-path:polygon(0_3.5%,_100%_0,_100%_100%,_0_100%)] overflow-hidden"
>
     
       {/* Animated marquee band */}
      <div className="mb-10 mt-8 w-[112%] -ml-[6%] border border-line py-3 text-[9vw] text-paper/90 sm:text-[2vw] -rotate-3 transform overflow-hidden pt-2">
  <Marquee
    items={["EXPLORE", "OBSERVE", "CREATE", "REFINE"]}
    direction="left"
    speed={26}
  />
</div>
      <div ref={innerRef} className="about-content mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Section eyebrow */}
        <div className="mb-14 flex items-center justify-between font-mono text-[10px] uppercase tracking-wide2 text-ash sm:text-xs">
          <span>02 — About</span>
          <span>Jakarta / Bandung — ID</span>
        </div>

        {/* Story block — asymmetric grid */}
        <div className="about-story grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-3xl leading-[0.95] text-paper sm:text-4xl">
              <span className="overflow-hidden block"><span className="about-line block">SAYA</span></span>
              <span className="overflow-hidden block"><span className="about-line block">INDRA —</span></span>
              <span className="overflow-hidden block text-ash"><span className="about-line block">DESAINER</span></span>
              <span className="overflow-hidden block text-ash"><span className="about-line block">VISUAL.</span></span>
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="overflow-hidden">
              <p className="about-line font-body text-lg leading-relaxed text-bone sm:text-xl md:text-2xl">
                Saya membangun identitas visual, gerak, dan pengalaman digital
                yang terasa personal — bukan sekadar rapi. Setiap proyek
                dimulai dari observasi dunia nyata, lalu diterjemahkan
                menjadi komposisi yang berani mengambil ruang.
              </p>
            </div>
            <div className="mt-6 overflow-hidden">
              <p className="about-line font-body text-base leading-relaxed text-ash sm:text-lg">
                Dari studio kecil di Bandung, saya bekerja lintas disiplin —
                branding, motion, dan pengembangan front-end — untuk klien
                yang percaya bahwa detail kecil membentuk kesan besar.
              </p>
            </div>
          </div>
        </div>

        {/* Big numbers */}
        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-line pt-12 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span
                ref={addNumberRef}
                className="font-display text-[15vw] leading-none text-paper sm:text-[6vw] md:text-[4.5vw]"
              >
                0{stat.suffix}
              </span>
              <span className="font-mono text-xs uppercase tracking-wide2 text-ash">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Philosophy pull-quote */}
        <blockquote className="about-quote mt-28 border-l border-line pl-6 sm:pl-10">
          <p className="font-display text-[7vw] leading-[0.95] text-paper sm:text-[4.5vw] md:text-[3.4vw]">
            "DESAIN BUKAN TENTANG MEMPERINDAH — TAPI MEMBUAT SESUATU
            TERASA JUJUR."
          </p>
        </blockquote>

        {/* Skills list — asymmetric */}
        <div className="about-skills mt-24 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <div
              key={skill}
              className="about-skill flex items-center gap-4 border-b border-line py-4"
            >
              <span className="font-mono text-xs text-ash">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg uppercase tracking-tight text-paper sm:text-xl">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>

     
    </section>
  );
}
