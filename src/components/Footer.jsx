
import {
  FaInstagram,
  FaTiktok,
  FaPinterestP,
} from "react-icons/fa";

function Footer() {
  const socials = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/arshgallery_/",
      icon: FaInstagram,
    },
    {
      name: "Pinterest",
      url: "https://pin.it/5aMcNal6w",
      icon: FaPinterestP,
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@arsh.gallery",
      icon: FaTiktok,
    },
  ];

  return (
    <footer className="bg-black text-white px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Alex-Gallery. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          {socials.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className="text-gray-400 transition duration-300 hover:text-white hover:-translate-y-1"
            >
              <Icon size={21} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
