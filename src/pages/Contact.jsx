
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { FaArrowRight } from "react-icons/fa";

function Contact() {
  const pageRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#F3EBDD] px-6 pb-24 pt-32 text-[#111111] md:px-12"
    >
      <section className="contact-content">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-black/50">
          Contact / 01
        </p>

        <h1 className="max-w-5xl text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-8xl">
          Let's
          <br />
          <span className="font-serif font-normal italic">Connect.</span>
        </h1>

        <p className="mt-8 max-w-xl text-sm leading-7 text-black/60">
          Have a question, collaboration idea, or something creative in mind?
          We'd love to hear from you.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-black/20 pt-10 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs uppercase tracking-widest text-black/50">
              General Enquiries
            </p>

            <h2 className="text-2xl font-medium md:text-4xl">
              Tell us what's on your mind.
            </h2>

            <p className="mt-5 text-sm leading-7 text-black/60">
              For photography sessions, please use our dedicated booking
              form so we can collect your preferred date and service.
            </p>

            <Link
              to="/bookings"
              className="mt-7 flex w-fit items-center gap-4 border-b border-black pb-3 text-xs uppercase tracking-widest"
            >
              Make A Booking <FaArrowRight />
            </Link>
          </div>

          {submitted ? (
            <div className="border border-black/20 p-8">
              <h2 className="text-2xl font-semibold">Thank you!</h2>
              <p className="mt-4 text-sm text-black/60">
                Your message form has been completed. Connect an email
                service to receive messages.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 border border-black px-5 py-3 text-xs uppercase tracking-widest"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest">
                  Your Name
                </label>
                <input
                  required
                  name="name"
                  placeholder="Full name"
                  className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest">
                  Subject
                </label>
                <input
                  required
                  name="subject"
                  placeholder="What is this about?"
                  className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full resize-y border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-5 bg-black px-7 py-5 text-xs uppercase tracking-widest text-[#F3EBDD] transition hover:bg-black/80"
              >
                Send Message <FaArrowRight />
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default Contact;
