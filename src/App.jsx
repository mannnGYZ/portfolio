import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createLenis, destroyLenis } from "./lib/lenis";
import Loader from "./components/Loader";
import Home from "./sections/Home";
import About from "./sections/About";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Process from "./sections/Process";
import Contact from "./sections/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const mainRef = useRef(null);

  useEffect(() => {
    const lenis = createLenis();
    lenis.stop(); // hold scroll while loader plays

    return () => {
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      const lenis = createLenis();
      lenis.start();
      // Give layout a tick to settle before triggers measure the page
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [loading]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <main ref={mainRef} className="relative bg-ink">
        {/* Section stack: each scene is pinned/overlapped in its own file via
            ScrollTrigger. Panels after Home carry .scene-panel so they cast a
            shadow and sit above the previous scene while it "sinks". */}
        <Home />
        <About />
        <Work />
        <Skills />
        <Process />
        <Contact />
      </main>
    </>
  );
}
