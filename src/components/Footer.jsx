import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Alex-Gallery. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-gray-400 transition hover:text-white"
          >
            <FaInstagram size={20} />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-gray-400 transition hover:text-white"
          >
            <FaFacebookF size={20} />
          </a>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-gray-400 transition hover:text-white"
          >
            <FaTiktok size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;