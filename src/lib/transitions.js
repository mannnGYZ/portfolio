import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createRiseTransition(sectionEl, prevInnerEl) {
  if (!sectionEl) return null;

  // Set section baru (About) agar meluncur murni dari bawah untuk menutupi Home
  gsap.set(sectionEl, { yPercent: 10});

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: "top bottom", // Dimulai saat bagian atas About masuk dari bawah viewport
      end: "top top",      // Selesai tepat saat About menutupi Home penuh di atas
      scrub: 0.8,
    },
  });

  // Section About naik ke posisi normalnya (0%)
  tl.to(sectionEl, { 
    yPercent: 0, 
    ease: "none" 
  }, 0);

  // Jika ingin Home sedikit meredup/mengecil saat tertutup
  if (prevInnerEl) {
    tl.to(
      prevInnerEl,
      {
        yPercent: 10,        // Home sedikit tertahan ke bawah
        scale: 0.95,         // Home mengecil tipis
        opacity: 0.4,        // Home meredup saat tertutup menu About
        ease: "none",
      },
      0
    );
  }

  return tl.scrollTrigger;
}