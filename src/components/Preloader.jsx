import { useEffect, useRef } from "react";
import gsap from "gsap";

function Preloader() {
  const preloaderRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".loader-text", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })
        .to(".loader-line", {
          scaleX: 1,
          duration: 1,
          ease: "power3.inOut",
        })
        .to(preloaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          delay: 0.3,
        });
    }, preloaderRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-[#F3EBDD]"
    >
      <div className="overflow-hidden">
        <h1 className="loader-text text-5xl font-bold tracking-tighter md:text-8xl">
          ALEX-GALLERY<span className="text-gray-500">.</span>
        </h1>
      </div>

      <div className="mt-8 h-[1px] w-48 overflow-hidden bg-white/20">
        <div className="loader-line h-full w-full origin-left scale-x-0 bg-[#F3EBDD]" />
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.4em] text-gray-400">
        Capturing Moments
      </p>
    </div>
  );
}

export default Preloader;