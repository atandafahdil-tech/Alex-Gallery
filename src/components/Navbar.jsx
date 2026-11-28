import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
    { name: "Bookings", path: "/bookings" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#F3EBDD] text-black">
      <nav className="flex items-center justify-between px-6 py-5 md:px-12">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tighter"
          onClick={() => setMenuOpen(false)}
        >
          ALEX<span className="text-gray-500">-GALLERY.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm uppercase tracking-widest transition-colors duration-300 ${
                  isActive
                    ? "font-semibold text-black"
                    : "text-gray-500 hover:text-black"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden bg-[#F3EBDD] transition-all duration-500 md:hidden ${
          menuOpen ? "max-h-[500px] border-t border-black/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4">
          {navLinks.map((link, index) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="border-b border-black/10 py-4 text-lg"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Navbar;