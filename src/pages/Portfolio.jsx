import { useEffect, useRef, useState } from "react";
import { HiArrowLongRight } from "react-icons/hi2";
import gsap from "gsap";

// `focus` = which part of the photo stays visible when it is cropped into the frame (object-position).
// Numbers are generated automatically, so adding or removing a slide never creates duplicates.
const rawProjects = [
  {
    category: "Creative Presentation",
    title: "INTRODUCTION",
    description:
      "Rooted in fashion, lifestyle, and beauty, my work explores the balance between concept and visual expression. From elevated product imagery to brand-focused storytelling, every image is crafted to communicate mood, identity, and sophistication through thoughtful creative direction.",
    image: "/IMG_6842.jpg",
    focus: "50% 33%",
  },
  {
    category: "Portrait Photography",
    title: "PORTRAITS",
    description:
      "Every face tells a different story. This collection captures personality, confidence, and emotion through carefully composed portraits and expressive lighting.",
    image: "/IMG_8522portrait.jpg",
    focus: "50% 35%",
  },
  {
    category: "Portrait Photography",
    title: "THE GRADUATE",
    description:
      "A milestone captured with pride. Full-length framing and clean studio light turn a graduation day into a lasting portrait.",
    image: "/IMG_8522.jpg",
    focus: "50% 38%",
  },
  {
    category: "Alex Arsh",
    title: "ALEX ARSH",
    description:
      "A visual identity built around creativity, perspective, and the art of seeing ordinary moments differently. Explore the vision behind the lens.",
    image: "/IMG_8891.jpg",
    focus: "50% 35%",
  },
  {
    category: "Fashion Photography",
    title: "FASHION & STYLE",
    description:
      "A celebration of fashion, individuality, and personal expression. Bold styling and intentional composition come together to create striking visual stories.",
    image: "/IMG_8872.jpg",
    focus: "50% 35%",
  },
  {
    category: "Fashion Collection",
    title: "FASHION & LIFESTYLE",
    description:
      "From contemporary fashion to everyday lifestyle, this collection explores style, culture, and the details that make every look unique.",
    image: "/IMG_7711.jpg",
    focus: "50% 42%",
  },
  {
    category: "Fashion Collection",
    title: "FASHION & LIFESTYLE",
    description:
      "Soft light, sculpted shapes, and quiet confidence. A relaxed pose and a clean palette bring an effortless, elevated lifestyle look.",
    image: "/IMG_7714.jpg",
    focus: "50% 42%",
  },
  {
    category: "Beauty Photography",
    title: "BEAUTY & CLASS",
    description:
      "An exploration of beauty through refined details, expressive portraits, and creative lighting. Simple ideas become timeless visual statements.",
    image: "/IMG_6836.jpg",
    focus: "50% 28%",
  },
  {
    category: "Beauty Photography",
    title: "BEAUTY & CLASS",
    description:
      "Refined styling and polished details come together in a portrait built around poise and elegance.",
    image: "/IMG_7640.jpg",
    focus: "50% 30%",
  },
  {
    category: "Creative Portraits",
    title: "BEAUTY & FACES",
    description:
      "A collection focused on expression, character, and individuality. Each portrait is designed to bring out the personality behind the image.",
    image: "/IMG_7030.jpg",
    focus: "50% 60%",
  },
  {
    category: "Creative Portraits",
    title: "BEAUTY & FACES",
    description:
      "Soft colour, direct eye contact, and a simple setup let the face and expression lead the frame.",
    image: "/IMG_7035.jpg",
    focus: "50% 62%",
  },
  {
    category: "Wedding & Couple Photography",
    title: "THE CELEBRATION",
    description:
      "A timeless celebration of love, elegance, and togetherness. This collection captures beautiful moments through expressive portraits, thoughtful styling, and carefully composed frames.",
    image: "/P1844913.jpg",
    focus: "50% 36%",
  },
  {
    category: "Wedding & Couple Photography",
    title: "INTIMATE MOMENTS",
    description:
      "A beautiful story told through quiet moments and genuine connection. Every frame captures the atmosphere, emotion, and elegance of a special occasion.",
    image: "/P1844905.jpg",
    focus: "50% 40%",
  },
  {
    category: "Creative Direction",
    title: "CREATIVE CONCEPT",
    description:
      "Ideas brought to life through imagination and visual storytelling. Every concept begins with a vision and develops into a carefully crafted image.",
    image: "/P1844893.jpg",
    focus: "50% 45%",
  },
  {
    category: "Creative Projects",
    title: "CREATIVE CONCEPT",
    description:
      "Experimental visuals, distinctive compositions, and creative ideas come together in a collection that celebrates originality.",
    image: "/IMG_6916.jpg",
    focus: "50% 62%",
  },
  {
    category: "Brand Photography",
    title: "PRODUCT & BRAND",
    description:
      "Visual content created to give brands a stronger identity. From product details to promotional imagery, every frame is designed with purpose.",
    // Placeholder: no product photos yet. Replace with a file in /public when you have one.
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600",
    focus: "50% 50%",
  },
];

const projects = rawProjects.map((p, i) => ({
  ...p,
  number: String(i + 1).padStart(2, "0"),
}));

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null);
  const thumbnailRef = useRef(null);

  const activeProject = projects[activeIndex];

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const selectProject = (index) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portfolio-animate",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    const selectedThumbnail = thumbnailRef.current?.children[activeIndex];

    selectedThumbnail?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex]);

  return (
    <main className="min-h-screen bg-[#f0f0f2] px-4 pb-12 pt-8 text-[#f3ebdd] sm:px-8 sm:pt-10">
      {/* Main portfolio presentation */}
      <section
        ref={contentRef}
        className="relative mx-auto flex min-h-[650px] w-full max-w-[1000px] flex-col overflow-hidden bg-[#090609] px-5 pb-8 pt-7 sm:min-h-[720px] sm:px-10 sm:pb-10 sm:pt-9"
      >
        {/* Top bar */}
        <div className="portfolio-animate z-20 flex w-full items-center justify-between">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] sm:text-xs">
            {activeProject.category}
          </p>

          <button
            onClick={showNext}
            aria-label="Next project"
            className="group flex h-11 w-12 items-center justify-center text-[#f3ebdd] transition hover:translate-x-2"
          >
            <HiArrowLongRight
              size={34}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </button>
        </div>

        {/* Image and title stage */}
        <div className="relative mt-8 flex h-[360px] w-full shrink-0 items-center justify-center sm:mt-8 sm:h-[460px]">
          {/* Main image */}
          <div className="portfolio-animate absolute inset-y-0 left-1/2 w-[90%] -translate-x-1/2 overflow-hidden sm:w-[72%]">
            <img
              key={activeProject.image}
              src={activeProject.image}
              alt={activeProject.title}
              style={{ objectPosition: activeProject.focus }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Dark overlay for title readability */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-black/50 to-transparent" />

          {/* Main title */}
          <h1
            key={activeProject.title + activeProject.number}
            className="portfolio-animate pointer-events-none absolute bottom-3 left-1/2 z-10 w-full -translate-x-1/2 px-2 text-center text-[clamp(2.1rem,8.5vw,7rem)] font-black leading-[0.95] tracking-[-0.065em] text-[#f3ebdd] sm:bottom-0"
          >
            {activeProject.title}
          </h1>
        </div>

        {/* Project information */}
        <div className="portfolio-animate mx-auto mt-8 w-full max-w-[650px] text-center sm:mt-7">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b9a991]">
            {activeProject.number} / {activeProject.category}
          </p>

          <p className="text-[11px] leading-[1.9] text-[#e4ded5] sm:text-xs">
            {activeProject.description}
          </p>
        </div>

        {/* Bottom details */}
        <div className="portfolio-animate mt-auto flex w-full flex-wrap items-center justify-between gap-3 pt-8 text-[10px] sm:pt-10 sm:text-xs">
          <p className="font-semibold tracking-[0.12em]">ALEX ARSH</p>

          <a
            href="mailto:alexarshvisuals@gmail.com"
            className="transition hover:text-white"
          >
            alexarshvisuals@gmail.com
          </a>
        </div>
      </section>

      {/* Thumbnail navigation */}
      <section className="mx-auto mt-7 w-full max-w-[1350px]">
        <div
          ref={thumbnailRef}
          className="flex gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, index) => (
            <button
              key={project.number}
              onClick={() => selectProject(index)}
              aria-label={`View ${project.title}`}
              aria-pressed={activeIndex === index}
              className={`group relative h-[76px] w-[120px] shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-300 sm:h-[85px] sm:w-[150px] ${
                activeIndex === index
                  ? "border-[#777] p-[3px]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-md">
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ objectPosition: project.focus }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/35" />

                <p className="absolute bottom-1 left-1 text-left text-[13px] font-black leading-none tracking-tight text-[#f3ebdd] sm:text-base">
                  {project.title}
                </p>

                <span className="absolute bottom-1 right-1 text-[10px] font-bold text-white">
                  {project.number}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Portfolio;
