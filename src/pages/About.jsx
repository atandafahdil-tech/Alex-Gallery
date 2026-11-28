import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading > *", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from(".about-image", {
        scale: 1.1,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image",
          start: "top 85%",
        },
      });

      gsap.from(".about-text", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 85%",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F3EBDD] text-[#111111]"
    >
      {/* Hero */}
      <section className="about-heading px-6 pb-16 pt-36 md:px-12 md:pt-48">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-black/50">
          The Photographer / 01
        </p>

        <h1 className="max-w-6xl text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-9xl">
          Behind
          <br />
          <span className="font-serif font-normal italic">
            The Lens.
          </span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-black/20 pt-6 md:flex-row md:items-end">
          <p className="max-w-xl text-base leading-7 text-black/60 md:text-lg">
            Every photograph begins with a perspective. Every story begins
            with a moment worth remembering.
          </p>

          <p className="text-xs uppercase tracking-widest text-black/50">
            Alex Arsh / Alex-Gallery
          </p>
        </div>
      </section>

      {/* Photographer Image */}
      <section className="px-6 md:px-12">
        <div className="about-image relative h-[450px] overflow-hidden bg-black/10 md:h-[750px]">
          <img
            src="Alex-Gallery/public/IMG_4592.jpg"
            alt="Photographer portrait placeholder"
            className="h-full w-full object-cover"
          />

          <div className="absolute bottom-6 left-6 bg-[#F3EBDD] px-5 py-3 text-xs uppercase tracking-widest">
            Alex Arsh / Photographer
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="grid grid-cols-1 gap-12 px-6 py-24 md:grid-cols-2 md:px-12 md:py-36">
        <div className="about-text">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-black/50">
            The Story / 02
          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            More than
            <br />
            <span className="font-serif font-normal italic">
              just a photograph.
            </span>
          </h2>
        </div>

        <div className="about-text space-y-6 text-sm leading-8 text-black/60 md:text-base">
          <p>
            Alex-Gallery is a photography brand built around the beauty
            of real moments, genuine emotions, and meaningful stories.
          </p>

          <p>
            Through the lens of Alex Arsh, every session becomes an
            opportunity to create something personal, expressive, and
            timeless.
          </p>

          <p>
            From portraits and celebrations to creative projects, the goal
            is simple: to capture images that feel as meaningful years
            from now as they do today.
          </p>

          <p className="text-xs uppercase tracking-widest text-black/40">
            Temporary biography — to be updated with Alex's actual story.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#111111] px-6 py-24 text-[#F3EBDD] md:px-12 md:py-36">
        <p className="mb-8 text-xs uppercase tracking-[0.4em] text-white/50">
          Our Philosophy / 03
        </p>

        <h2 className="max-w-6xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-8xl">
          Not just images.
          <br />
          <span className="font-serif font-normal italic">
            Stories that stay.
          </span>
        </h2>

        <p className="mt-10 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
          We believe the most powerful photographs are the ones that
          make you feel something. Our approach is built around
          authenticity, creativity, and the details that make every
          moment unique.
        </p>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-black/50">
          Let's Create Together / 04
        </p>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-4xl text-4xl font-bold tracking-tighter md:text-7xl">
            Have a story
            <br />
            worth capturing?
          </h2>

          <Link
            to="/bookings"
            className="flex w-fit items-center gap-5 border border-black bg-transparent px-7 py-5 text-xs uppercase tracking-widest text-[#111111] transition-colors duration-300 hover:!bg-[#111111] hover:!text-[#F3EBDD]"
          >
            Book A Session
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;