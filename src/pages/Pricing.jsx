
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiArrowUpRight, HiCheck } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    number: "01",
    title: "Editorial Portrait Shoot",
    price: "₦115,000",
    subtitle: "Creative storytelling",
    description:
      "Creative, story-driven photography that brings concepts, ideas, and visual stories to life.",
    features: [
      "Creative Direction",
      "Mood Board Submission",
      "5 Editorial Pieces",
      "1 Hour Shoot Time",
    ],
    addOns: [
      "Extra Images: ₦12,000",
      "Extra Shooting Hours: ₦25,000/hr",
      "Reel Content: ₦70,000",
      "Editorial Make Up: ₦80,000",
    ],
  },
  {
    number: "02",
    title: "Fashion & Lifestyle Shoot",
    price: "₦100,000",
    subtitle: "Style meets creativity",
    description:
      "Striking fashion photography for models, designers, portfolios, lookbooks, and campaigns.",
    features: [
      "Stylist Recommendations",
      "Mood Board Submission",
      "5 Fashion Images",
      "1 Hour Shoot Time",
    ],
    addOns: [
      "Extra Images: ₦10,000",
      "Extra Shooting Hours: ₦25,000/hr",
      "Reel Content: ₦70,000",
      "Stylist: ₦150,000 – ₦250,000 (Depending on Recommendations)",
    ],
  },
  {
    number: "03",
    title: "Brand / Product Shoot",
    price: "₦400,000",
    subtitle: "Make your brand stand out",
    description:
      "Professional product and brand imagery designed to showcase your business and its identity.",
    features: [
      "Mood Board Submission",
      "40 Brand/Product Images",
      "6 Hour Shoot Time",
    ],
    addOns: [
      "Extra Images: ₦7,500",
      "Extra 3 Hours: ₦60,000",
      "Reel Campaign Videos: ₦80,000",
      "Professional Campaign Video: ₦250,000",
    ],
    note: "Location & studio fee is solely on the client.",
  },
  {
    number: "04",
    title: "Birthday or Corporate Shoot",
    price: "₦85,000",
    subtitle: "Moments worth remembering",
    description:
      "Capturing important celebrations, professional gatherings, and memorable occasions.",
    features: [
      "Mood Board Submission",
      "5 Portraits",
      "1 Hour Shoot Time",
    ],
    addOns: [
      "Extra Images: ₦10,000",
      "Extra Shooting Hours: ₦25,000/hr",
      "Reel Content: ₦70,000",
      "Beauty Make Up: ₦70,000",
    ],
  },
  {
    number: "05",
    title: "Wedding Portrait Shoot",
    price: "₦150,000",
    subtitle: "Your special moments",
    description:
      "Beautiful wedding portraits capturing the emotion, elegance, and memories of your special day.",
    features: [
      "Mood Board Submission",
      "8 Wedding Images",
      "1 Hour Shoot Time",
    ],
    addOns: [
      "Extra Images: ₦10,000",
      "Extra Shooting Hours: ₦25,000/hr",
      "Reel Content: ₦70,000",
      "Beauty Make Up: ₦70,000",
    ],
  },
];

function Pricing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".pricing-card", {
        y: 40,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pricing-grid",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".pricing-bottom", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        scrollTrigger: {
          trigger: ".pricing-bottom",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={sectionRef}
      className="min-h-screen bg-[#f2ebdf] px-5 pb-24 pt-20 text-[#151515] md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="pricing-heading mb-16 border-b border-black/20 pb-10">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.25em]">
              Alex-Gallery / Investment
            </span>

            <span className="text-xs uppercase tracking-widest text-black/50">
              2026 — 2027
            </span>
          </div>

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-black/50">
            Photography Packages
          </p>

          <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-9xl">
            The <span className="text-black/35">Investment.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-black/65 md:text-lg">
              Every project is different. Choose the photography category
              that fits your vision and let's discuss the details.
            </p>

            <span className="text-xs uppercase tracking-[0.2em] text-black/50">
              Five Photography Packages
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="pricing-grid grid grid-cols-1 gap-5 md:grid-cols-2">
          {packages.map((pkg) => (
            <article
              key={pkg.number}
              className="pricing-card group flex flex-col border border-black/20 bg-[#f8f1e7] p-7 text-[#151515] transition duration-500 hover:border-black hover:bg-[#151515] hover:text-[#f2ebdf] md:p-10"
            >
              {/* Card Header */}
              <div className="mb-10 flex items-center justify-between">
                <span className="text-sm tracking-widest text-black/50 transition group-hover:text-white/50">
                  / {pkg.number}
                </span>

                <span className="rounded-full border border-black/20 px-4 py-2 text-[9px] uppercase tracking-[0.2em] transition group-hover:border-white/40">
                  Photography Package
                </span>
              </div>

              <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-black/50 transition group-hover:text-white/50">
                {pkg.subtitle}
              </p>

              <h2 className="mb-5 max-w-lg text-3xl font-bold uppercase leading-tight tracking-[-0.05em] md:text-4xl">
                {pkg.title}
              </h2>

              <p className="mb-8 max-w-lg text-sm leading-7 text-black/65 transition group-hover:text-white/65 md:text-base">
                {pkg.description}
              </p>

              {/* Package Price */}
              <div className="mb-8 border-y border-black/20 py-6 transition group-hover:border-white/20">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-black/50 transition group-hover:text-white/50">
                  Package Pricing
                </p>

                <p className="text-2xl font-bold uppercase tracking-tight">
                  {pkg.price}
                </p>

                <p className="mt-2 text-xs text-black/50 transition group-hover:text-white/50">
                  Additional services are available at extra cost.
                </p>
              </div>

              {/* Package Highlights */}
              <div className="mb-8">
                <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-black/50 transition group-hover:text-white/50">
                  Package Highlights
                </p>

                <ul className="space-y-4">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm"
                    >
                      <HiCheck
                        size={18}
                        className="shrink-0 text-black transition group-hover:text-[#f2ebdf]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Add-Ons */}
              {pkg.addOns && pkg.addOns.length > 0 && (
                <div className="mb-8 border-t border-black/20 pt-6 transition group-hover:border-white/20">
                  <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-black/50 transition group-hover:text-white/50">
                    Available Add-Ons
                  </p>

                  <ul className="space-y-3">
                    {pkg.addOns.map((addOn) => (
                      <li
                        key={addOn}
                        className="flex items-start gap-3 text-sm leading-6"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black transition group-hover:bg-[#f2ebdf]" />
                        {addOn}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Special Note */}
              {pkg.note && (
                <div className="mb-8 border-l-2 border-black/30 pl-4 transition group-hover:border-white/50">
                  <p className="text-xs leading-6 text-black/65 transition group-hover:text-white/65">
                    <span className="font-bold uppercase">Note:</span>{" "}
                    {pkg.note}
                  </p>
                </div>
              )}

              {/* Booking Button */}
              <div className="mt-auto pt-4">
                <Link
                  to="/bookings"
                  className="flex w-full items-center justify-between border border-[#151515] bg-[#f2ebdf] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] !text-[#151515] transition-colors duration-300 hover:!border-white hover:!bg-white hover:!text-[#151515] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current active:scale-[0.99]"
                >
                  <span>Request This Package</span>
                  <HiArrowUpRight size={19} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="pricing-bottom mt-24 border border-black bg-[#151515] px-6 py-16 text-center text-[#f2ebdf] md:px-12 md:py-24">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/50">
            Have Something Different In Mind?
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black uppercase leading-tight tracking-[-0.06em] md:text-7xl">
            Let's Discuss
            <br />
            Your Project.
          </h2>

          <p className="mx-auto mb-9 mt-6 max-w-lg text-sm leading-7 text-white/60">
            Tell us what you have in mind. We'll discuss your requirements
            and prepare a suitable photography package.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-4 border border-[#f2ebdf] bg-[#f2ebdf] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] !text-[#151515] transition-colors duration-300 hover:!border-white hover:!bg-white hover:!text-[#151515] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2ebdf] active:scale-[0.98]"
          >
            <span>Contact Us</span>
            <HiArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Pricing;
