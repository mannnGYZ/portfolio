import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createRiseTransition } from "../lib/transitions";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Email", value: "hello@indra.studio", href: "mailto:hello@indra.studio" },
  { label: "Instagram", value: "@indra.visual", href: "https://instagram.com" },
  { label: "LinkedIn", value: "/in/indra", href: "https://linkedin.com" },
];

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prevInner = document.querySelector("#process");
      createRiseTransition(sectionRef.current, prevInner);

      gsap.fromTo(
        ".contact-line",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        }
      );

      gsap.fromTo(
        ".contact-link",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".contact-links", start: "top 85%" },
        }
      );

      // Slow ambient drift on the giant background numeral
      gsap.to(".contact-bignum", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scene scene-panel relative z-50 -mt-[10vh] flex min-h-screen flex-col justify-between overflow-hidden rounded-t-[2.5rem] bg-void px-6 pb-10 pt-[14vh] sm:rounded-t-[4rem] sm:px-10"
    >
      <span className="contact-bignum pointer-events-none absolute -right-[6vw] top-[6vh] select-none font-display text-[42vw] leading-none text-panel/40 sm:text-[26vw]">
        06
      </span>

      <div className="relative z-10">
        <div className="mb-14 flex items-center justify-between font-mono text-[10px] uppercase tracking-wide2 text-ash sm:text-xs">
          <span>06 — Contact</span>
          <span>Let's talk</span>
        </div>

        <h2 className="font-display leading-[0.85] text-paper">
          <span className="block overflow-hidden text-[13vw] sm:text-[7.5vw]">
            <span className="contact-line block">LET'S CREATE</span>
          </span>
          <span className="block overflow-hidden text-[13vw] text-ash sm:text-[7.5vw]">
            <span className="contact-line block">SOMETHING</span>
          </span>
          <span className="block overflow-hidden text-[13vw] sm:text-[7.5vw]">
            <span className="contact-line block">UNIQUE.</span>
          </span>
        </h2>
      </div>

      <div className="contact-links relative z-10 mt-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="contact-link group flex items-baseline gap-4 font-display text-2xl uppercase text-paper transition-colors hover:text-ash sm:text-3xl"
            >
              <span className="font-mono text-xs text-ash">{link.label}</span>
              <span className="underline decoration-line decoration-1 underline-offset-8 group-hover:decoration-paper">
                {link.value}
              </span>
            </a>
          ))}
        </div>

        <p className="contact-link max-w-xs font-mono text-xs uppercase leading-relaxed tracking-wide text-ash">
          Berbasis di Bandung, tersedia untuk kolaborasi jarak jauh di
          mana pun kamu berada.
        </p>
      </div>

      <div className="relative z-10 mt-16 flex items-center justify-between border-t border-line pt-6 font-mono text-[10px] uppercase tracking-wide2 text-ash">
        <span>© {new Date().getFullYear()} Indra</span>
        <span>Explore My World</span>
      </div>
    </section>
  );
}
