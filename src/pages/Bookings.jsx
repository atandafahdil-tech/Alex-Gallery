
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";

const services = [
  "Editorial Portrait Shoot",
  "Fashion & Lifestyle Shoot",
  "Brand / Product Shoot",
  "Birthday or Corporate Shoot",
  "Wedding Portrait Shoot",
];

function Bookings() {
  const pageRef = useRef(null);
  const formRef = useRef(null);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".booking-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const formData = new FormData(formRef.current);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.get("name"),
          email: formData.get("email"),
          service: formData.get("service"),
          date: formData.get("date"),
          message: formData.get("message"),
          time: new Date().toLocaleString(),
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitted(true);
      formRef.current.reset();
    } catch (err) {
      console.error("Booking submission failed:", err);

      setError(
        "Your booking could not be sent. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function submitViaWhatsApp() {
    const form = formRef.current;

    // Check required fields before opening WhatsApp.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);

    const message = `
NEW ALEX-GALLERY BOOKING REQUEST

Name: ${formData.get("name")}
Email: ${formData.get("email")}
Package: ${formData.get("service")}
Preferred Date: ${formData.get("date")}
Message: ${formData.get("message") || "No additional message"}
    `.trim();

    const whatsappUrl = `https://wa.me/2349074816598?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#F3EBDD] px-6 pb-24 pt-32 text-[#111111] md:px-12"
    >
      <section className="booking-content">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-black/50">
          Bookings / 01
        </p>

        <h1 className="max-w-5xl text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-8xl">
          Let's make
          <br />
          <span className="font-serif font-normal italic">
            it memorable.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-sm leading-7 text-black/60">
          Tell us about your photography session. Share your ideas, preferred
          date, and the experience you're looking for.
        </p>

        {submitted ? (
          <div className="mt-16 border border-black/20 p-8">
            <h2 className="text-3xl font-semibold">Thank you!</h2>

            <p className="mt-4 text-sm leading-7 text-black/60">
              Your booking request has been sent successfully. Alex will review
              your details and get back to you.
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setError("");
              }}
              className="mt-6 border border-black px-5 py-3 text-xs uppercase tracking-widest transition hover:bg-black hover:text-[#F3EBDD]"
            >
              Submit Another
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-16 grid grid-cols-1 gap-8 border-t border-black/20 pt-10 md:grid-cols-2"
          >
            {/* Full Name */}
            <div>
              <label
                htmlFor="booking-name"
                className="mb-3 block text-xs uppercase tracking-widest"
              >
                Full Name
              </label>

              <input
                required
                id="booking-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
              />
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="booking-email"
                className="mb-3 block text-xs uppercase tracking-widest"
              >
                Email Address
              </label>

              <input
                required
                id="booking-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email"
                className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
              />
            </div>

            {/* Photography Service */}
            <div>
              <label
                htmlFor="booking-service"
                className="mb-3 block text-xs uppercase tracking-widest"
              >
                Photography Service
              </label>

              <select
                required
                id="booking-service"
                name="service"
                defaultValue=""
                className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
              >
                <option value="" disabled>
                  Select a service
                </option>

                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label
                htmlFor="booking-date"
                className="mb-3 block text-xs uppercase tracking-widest"
              >
                Preferred Date
              </label>

              <input
                required
                id="booking-date"
                name="date"
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                className="w-full border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
              />
            </div>

            {/* Session Details */}
            <div className="md:col-span-2">
              <label
                htmlFor="booking-message"
                className="mb-3 block text-xs uppercase tracking-widest"
              >
                Tell Us About Your Session
              </label>

              <textarea
                required
                id="booking-message"
                name="message"
                rows="5"
                placeholder="Your ideas, location, and anything else we should know..."
                className="w-full resize-y border-b border-black/30 bg-transparent py-4 outline-none focus:border-black"
              />
            </div>

            {/* Error Message */}
            {error && (
              <p role="alert" className="text-sm text-red-700 md:col-span-2">
                {error}
              </p>
            )}

            {/* Submit Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="flex w-fit items-center gap-5 bg-black px-7 py-5 text-xs uppercase tracking-widest text-[#F3EBDD] transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending Request..." : "Submit Booking Request"}

                {!loading && <FaArrowRight />}
              </button>

              <button
                type="button"
                onClick={submitViaWhatsApp}
                disabled={loading}
                className="flex w-fit items-center gap-3 bg-[#25D366] px-7 py-5 text-xs uppercase tracking-widest text-black transition hover:bg-[#1ebe5d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FaWhatsapp className="text-lg" />
                Submit via WhatsApp
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

export default Bookings;
