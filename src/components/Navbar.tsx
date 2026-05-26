import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Bridal", href: "#bridal" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex flex-col"
    >
      {/* Top Contrast Box */}
      <div className={`bg-[#2B2B2B] text-white flex justify-center md:justify-between items-center px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
        isScrolled ? "h-0 overflow-hidden py-0 opacity-0" : "h-10 py-2 opacity-100"
      }`}>
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8A96B] font-bold">
          Glamour Beauty Hub
        </span>
        <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-wider text-white/70">
          <span>+91 98765 43210</span>
          <span>Shiv Colony, Sohna</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`transition-all duration-300 w-full ${
          isScrolled ? "bg-white/90 backdrop-blur-md border-b border-[#EADBC8] py-3 shadow-md" : "bg-white/50 backdrop-blur-sm border-b border-[#EADBC8] py-4 shadow-sm"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex flex-col items-start xl:items-center xl:flex-row gap-0 xl:gap-2">
            <span className="font-serif text-2xl tracking-widest uppercase text-[#8B5E57] font-bold">
              Glamour
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] -mt-1 xl:mt-0 text-[#C8A96B]">Beauty Hub & Unisex Salon</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-semibold hover:text-[#C8A96B] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#book"
              className="px-6 py-2 bg-[#8B5E57] text-white text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#6D4842] shadow-lg shadow-[#8B5E57]/20 transition-colors duration-300"
            >
              Book Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-primary-bg flex flex-col items-center justify-center gap-8 overflow-hidden shadow-lg"
          >
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-serif text-text-dark"
              >
                {link.name}
              </motion.a>
            ))}
            <a
              href="#book"
              onClick={() => setIsOpen(false)}
              className="mt-4 px-8 py-3 bg-text-dark text-soft-white uppercase tracking-wider rounded-full"
            >
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
    </motion.div>
  );
}
