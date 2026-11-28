import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { FaArrowRight } from "react-icons/fa";

function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 70,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from(".hero-image", {
        scale: 1.15,
        duration: 1.8,
        ease: "power3.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-[#F3EBDD] text-[#111111]">
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-black px-6 pb-12 pt-32 text-[#F3EBDD] md:px-12">
        <img
          className="hero-image absolute inset-0 h-full w-full object-cover opacity-55"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=2000&q=90"
          alt="Portrait photography"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />

        <div className="hero-copy relative z-10">
          <p className="mb-6 text-xs uppercase tracking-[0.4em]">
            Photographer / Creative Storyteller
          </p>

          <h1 className="max-w-6xl text-6xl font-bold uppercase leading-[0.85] tracking-tighter md:text-9xl">
            Moments
            <br />
            <span className="font-serif font-normal italic">
              That Last.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-7 text-white/70 md:text-base">
              Every photograph holds a story. Alex-Gallery captures the
              moments, emotions, and memories that deserve to last forever.
            </p>

            <Link
              to="/portfolio"
              className="flex w-fit items-center gap-5 border border-white/60 bg-transparent px-6 py-4 text-xs uppercase tracking-widest text-white transition-colors duration-300 hover:!bg-[#F3EBDD] hover:!text-[#111111]"
            >
              Explore The Gallery
              <FaArrowRight />
            </Link>
          </div>
        </div>

        <div className="relative z-10 mt-12 flex justify-between border-t border-white/30 pt-5 text-[10px] uppercase tracking-widest text-white/60">
          <span>Alex Arsh / Alex-Gallery</span>
          <span>Scroll To Explore ↓</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-black/50">
          The Art Of Seeing
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold leading-tight tracking-tight md:text-7xl">
          Photography is more than what we see.
          <span className="font-serif font-normal italic text-black/40">
            {" "}It's what we feel.
          </span>
        </h2>

        <div className="mt-12 flex justify-end">
          <Link
            to="/about"
            className="flex items-center gap-4 border-b border-black pb-3 text-xs uppercase tracking-widest"
          >
            Discover Our Story
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Featured Work */}
      <section className="bg-[#111111] px-6 py-24 text-[#F3EBDD] md:px-12">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-white/50">
              Selected Works / 01
            </p>
            <h2 className="text-4xl font-bold tracking-tight md:text-7xl">
              The Gallery.
            </h2>
          </div>

          <Link
            to="/portfolio"
            className="hidden items-center gap-3 text-xs uppercase tracking-widest md:flex"
          >
            View All Work <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <img
            className="h-[450px] w-full object-cover md:h-[650px]"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
            alt="Portrait"
            loading="lazy"
          />

          <img
            className="mt-0 h-[450px] w-full object-cover md:mt-24 md:h-[650px]"
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85"
            alt="Wedding photography"
            loading="lazy"
          />
        </div>

        <Link
          to="/portfolio"
          className="mt-8 flex w-fit items-center gap-4 border-b border-white/40 pb-3 text-xs uppercase tracking-widest md:hidden"
        >
          View All Work <FaArrowRight />
        </Link>
      </section>

      {/* Services Preview */}
      <section className="px-6 py-24 md:px-12">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-black/50">
          What We Do
        </p>

        <h2 className="mb-12 text-4xl font-bold tracking-tight md:text-7xl">
          The Experience.
        </h2>

        <div className="border-t border-black/20">
          {["Portraits", "Weddings", "Events", "Fashion & Lifestyle"].map(
            (service, index) => (
              <Link
                key={service}
                to="/services"
                className="group flex items-center justify-between border-b border-black/20 py-7 transition hover:px-4"
              >
                <div className="flex items-center gap-8">
                  <span className="text-xs text-black/40">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-medium md:text-4xl">
                    {service}
                  </h3>
                </div>

                <FaArrowRight className="transition-transform group-hover:-rotate-45" />
              </Link>
            )
          )}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-[#111111] px-6 py-24 text-[#F3EBDD] md:px-12 md:py-36">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-white/50">
          Your Story, Our Lens
        </p>

        <h2 className="max-w-5xl text-5xl font-bold uppercase leading-[0.95] tracking-tighter md:text-8xl">
          Let's create
          <br />
          <span className="font-serif font-normal italic">
            something timeless.
          </span>
        </h2>

        <Link
          to="/bookings"
          className="mt-10 flex w-fit items-center gap-5 border border-[#F3EBDD] bg-transparent px-7 py-5 text-xs uppercase tracking-widest text-[#F3EBDD] transition-colors duration-300 hover:!bg-[#F3EBDD] hover:!text-[#111111]"
        >
          Book Your Session <FaArrowRight />
        </Link>
      </section>
    </main>
  );
}

export default Home;