import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HiArrowUpRight,
  HiOutlineCamera,
  HiOutlineSparkles,
  HiOutlineShoppingBag,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Editorial Shoot",
    description:
      "Creative, story-driven photography that brings concepts, ideas, and visual stories to life.",
    icon: HiOutlineSparkles,
    details: ["Creative direction", "Concept development", "Editorial portraits"],
  },
  {
    number: "02",
    title: "Fashion Shoot",
    description:
      "Striking fashion photography for models, designers, portfolios, lookbooks, and campaigns.",
    icon: HiOutlineCamera,
    details: ["Fashion portraits", "Model portfolios", "Lookbooks and campaigns"],
  },
  {
    number: "03",
    title: "Brand / Product Shoot",
    description:
      "Professional product and brand imagery designed to showcase your business and its identity.",
    icon: HiOutlineShoppingBag,
    details: ["Product photography", "Brand visuals", "Promotional content"],
  },
  {
    number: "04",
    title: "Birthday & Corporate Shoot",
    description:
      "Capturing important celebrations, professional gatherings, and memorable occasions.",
    icon: HiOutlineBuildingOffice2,
    details: ["Birthday photography", "Corporate events", "Special occasions"],
  },
];

function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Force ScrollTrigger to recalculate positions after fonts/images load
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.from(".services-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // 1. Use ScrollTrigger.batch for reliable grid staggering
      ScrollTrigger.batch(".service-card", {
        start: "top 90%", // Trigger a bit earlier
        once: true, // Fire only once
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            overwrite: true, // Prevents conflicts
          }),
      });

      // 2. CTA Animation
      gsap.to(".services-cta", {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-cta",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <main
      ref={sectionRef}
      className="min-h-screen bg-[#f2ebdf] px-5 pb-24 pt-20 text-[#151515] md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="services-heading mb-16 border-b border-black/20 pb-10">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.25em]">
              Alex-Gallery / What We Do
            </span>
            <span className="text-xs uppercase tracking-widest text-black/50">
              01 — 04
            </span>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-black/50">
            Photography Services
          </p>

          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-9xl">
            Our <span className="text-black/35">Services.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-black/65 md:text-lg">
              Every photograph tells a story. Explore our photography
              services and let's create something worth remembering.
            </p>

            <Link
              to="/pricing"
              className="flex w-fit items-center gap-3 border-b border-black pb-2 text-xs uppercase tracking-[0.2em] transition hover:gap-5"
            >
              Explore Packages <HiArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* Service Cards */}
        <div className="services-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                // NOTE: Added inline styles for the initial hidden state here.
                // This prevents GSAP from getting confused on mobile mounts.
                style={{ opacity: 0, visibility: "hidden", transform: "translateY(60px)" }}
                className="service-card group border border-black/20 bg-[#eee5d7] p-7 transition duration-500 hover:border-black hover:bg-[#151515] hover:text-[#f2ebdf] md:p-10"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-sm tracking-widest text-black/50 transition group-hover:text-white/50">
                    / {service.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/20 transition group-hover:border-white/40">
                    <Icon size={23} />
                  </div>
                </div>

                <h2 className="mb-5 max-w-lg text-3xl font-bold uppercase leading-tight tracking-[-0.05em] md:text-4xl">
                  {service.title}
                </h2>

                <p className="mb-8 max-w-lg text-sm leading-7 text-black/65 transition group-hover:text-white/65 md:text-base">
                  {service.description}
                </p>

                <div className="mb-9 border-t border-black/20 pt-6 transition group-hover:border-white/20">
                  <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-black/50 transition group-hover:text-white/50">
                    What We Offer
                  </p>

                  <ul className="space-y-3">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-black transition group-hover:bg-[#f2ebdf]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/bookings"
                  className="flex w-fit items-center gap-3 border-b border-black pb-2 text-xs uppercase tracking-[0.2em] transition group-hover:border-white"
                >
                  Book This Service
                  <HiArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <section 
          // Same initial hidden state here
          style={{ opacity: 0, visibility: "hidden", transform: "translateY(40px)" }}
          className="services-cta mt-24 border border-black bg-[#151515] px-6 py-20 text-center text-[#f2ebdf] md:px-12 md:py-28"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/60">
            Let's Create Something
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black uppercase leading-tight tracking-[-0.06em] md:text-7xl">
            Your Vision.
            <br />
            Our Perspective.
          </h2>

          <p className="mx-auto mb-10 mt-6 max-w-lg text-sm leading-7 text-white/70">
            Have a project in mind? Let's turn your ideas into photographs
            that make an impression.
          </p>

          <Link
            to="/bookings"
            className="relative z-20 inline-flex min-h-14 items-center justify-center gap-4 rounded-full border-2 border-[#f2ebdf] bg-[#f2ebdf] px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] !text-[#151515] shadow-xl transition-all duration-300 hover:scale-105 hover:border-white hover:bg-white"
          >
            <span className="!text-[#151515]">Book A Session</span>
            <HiArrowUpRight size={20} className="!text-[#151515]" />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Services;