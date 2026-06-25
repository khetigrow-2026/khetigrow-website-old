import { useEffect, useState, useRef } from "react";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Lock scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  // Outside click close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        !menuButtonRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#2f4a35] shadow-md">
      <nav className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="KhetiGrow" className="h-12 object-contain" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <DesktopNav to="/">Home</DesktopNav>
          <DesktopNav to="/products">Our Products</DesktopNav>
          <DesktopNav to="/services">Services</DesktopNav>
          <DesktopNav to="/about">About Us</DesktopNav>
          <DesktopNav to="/contact">Contact Us</DesktopNav>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuButtonRef}
          className="md:hidden"
          onClick={() => setIsOpen(true)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className="h-0.5 bg-white rounded"></span>
            <span className="h-0.5 bg-white rounded"></span>
            <span className="h-0.5 bg-white rounded"></span>
          </div>
        </button>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-[260px] bg-[#2f4a35] text-white transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-6">
          <button
            className="self-end text-2xl"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>

          <MobileNav to="/" onClick={() => setIsOpen(false)}>Home</MobileNav>
          <MobileNav to="/products" onClick={() => setIsOpen(false)}>Our Products</MobileNav>
          <MobileNav to="/services" onClick={() => setIsOpen(false)}>Services</MobileNav>
          <MobileNav to="/about" onClick={() => setIsOpen(false)}>About Us</MobileNav>
          <MobileNav to="/contact" onClick={() => setIsOpen(false)}>Contact Us</MobileNav>
        </div>
      </aside>
    </header>
  );
}

/* ---------- Desktop Link ---------- */
function DesktopNav({ to, children }) {
  return (
    <RouterNavLink
      to={to}
      className={({ isActive }) =>
        `relative text-white font-medium transition ${
          isActive ? "after:w-full" : "after:w-0"
        }
        after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-yellow-400 after:transition-all`
      }
    >
      {children}
    </RouterNavLink>
  );
}

/* ---------- Mobile Link ---------- */
function MobileNav({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="text-lg font-medium hover:text-yellow-400 transition"
    >
      {children}
    </Link>
  );
}
