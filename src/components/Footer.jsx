import { useRef, useEffect, useState } from "react";
import {
  FaLeaf,
  FaTractor,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Animate footer elements on scroll
    gsap.fromTo(
      ".footer-section",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="bg-black/90 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand Info */}
          <div className="footer-section">
            <div className="flex items-center mb-4">
              <img src="/logo.png" alt="logo" className="h-10 w-10 mr-2" />
              <h3 className="text-2xl font-bold">KhetiGrow</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Empowering farmers with agricultural solutions for sustainable
              growth.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-[#efa923]">
              Quick Links
            </h4>

            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.path}
                    className="text-gray-300 hover:text-[#efa923] transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-[#efa923]">
              Contact Us
            </h4>

            <div className="space-y-3">
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-[#efa923] mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  Government Engineering College Vaishali, Bihar, India
                </span>
              </div>

              <div className="flex items-start">
                <FaEnvelope className="text-[#efa923] mt-1 mr-3 flex-shrink-0" />
                <a
                  href="mailto:contact@khetigrow.in"
                  className="text-gray-300 hover:text-[#efa923] transition-colors"
                >
                  contact@khetigrow.in
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-[#efa923]">
              Newsletter
            </h4>

            <p className="text-gray-300 mb-4">
              Subscribe for farming insights and updates
            </p>

            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="enter your email"
                className="bg-white/90 rounded-lg px-4 py-2 text-black/80 placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-[#efa923]"
              />

              <button
                type="submit"
                className="bg-[#efa923] hover:bg-[#e2b45e] text-black font-medium py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#efa923] my-8"></div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-8">
          {[
            {
              icon: <FaWhatsapp />,
              label: "WhatsApp",
              link: "https://whatsapp.com/channel/0029VbBBJ0v0wajrG2n91A1C",
            },
            {
              icon: <FaLinkedinIn />,
              label: "LinkedIn",
              link: "https://www.linkedin.com/company/kheti-grow/",
            },
            {
              icon: <FaInstagram />,
              label: "Instagram",
              link: "https://www.instagram.com/khetigrow",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.link}
              aria-label={item.label}
              className="w-10 h-10 bg-[#efa923]/20 hover:bg-[#efa923] rounded-full flex items-center justify-center text-white hover:text-black transition-all duration-300"
            >
              <span className="text-lg">{item.icon}</span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          <p className="mb-2">
            © {new Date().getFullYear()} KhetiGrow Technologies. All rights reserved.
          </p>

          <div className="flex justify-center space-x-4">
            <a href="/privacy-policy" className="hover:text-[#efa923] transition-colors">
              Privacy Policy
            </a>

            <a href="/terms-conditions" className="hover:text-[#efa923] transition-colors">
              Terms of Service
            </a>

            <a href="/contact" className="hover:text-[#efa923] transition-colors">
              Contact
            </a>
          </div>
        </div>

      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-[#efa923] text-black p-3 rounded-full shadow-lg hover:bg-[#e2b45e] focus:outline-none transition-all duration-300"
          aria-label="Back to top"
        >
          <FaArrowUp className="text-lg" />
        </button>
      )}
    </footer>
  );
}
