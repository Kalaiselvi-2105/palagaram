import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: isHome ? "#home" : "/" },
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Specials", href: isHome ? "#specials" : "/#specials" },
    { label: "Reviews", href: isHome ? "#reviews" : "/#reviews" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  const isTransparent = isHome && !scrolled;

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        !isTransparent
          ? "bg-[#FAF8F5]/95 backdrop-blur-xl shadow-sm py-3"
          : "bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-lg transition-colors bg-[#C89B5A] ${!isTransparent ? "text-white" : "text-[#1A0E08]"}`}>
            P
          </div>
          <span className={`font-serif font-bold text-xl tracking-wider transition-colors ${!isTransparent ? "text-[#4B352A]" : "text-white"}`}>
            PALAGARAM
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = link.href === location;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    !isTransparent
                      ? `${isActive ? "text-[#C89B5A]" : "text-[#4B352A] hover:text-[#C89B5A]"}`
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label === "Gallery" && <Images className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />}
                  {link.label}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-[#C89B5A] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </a>
              );
            })}
          </div>

          <div className={`flex items-center gap-3 pl-5 ${!isTransparent ? "border-l border-[#EADBC8]" : "border-l border-white/20"}`}>
            <a href={isHome ? "#contact" : "/#contact"}>
              <Button
                variant="outline"
                size="sm"
                className={`rounded-full font-medium text-sm transition-all ${
                  !isTransparent
                    ? "border-[#C89B5A] text-[#C89B5A] hover:bg-[#C89B5A] hover:text-white"
                    : "border-white/60 text-white hover:bg-white/15 hover:border-white bg-transparent"
                }`}
              >
                Book Table
              </Button>
            </a>
            <a href="/menu">
              <Button size="sm" className="bg-[#C89B5A] text-white hover:bg-[#B88A4A] rounded-full font-medium text-sm shadow-md">
                Order Online
              </Button>
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${!isTransparent ? "text-[#4B352A]" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#FAF8F5]/98 backdrop-blur-xl border-t border-[#EADBC8] overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium py-3 px-3 text-[#4B352A] hover:text-[#C89B5A] hover:bg-[#F6F0E8] rounded-lg transition-colors flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label === "Gallery" && <Images className="w-4 h-4 text-[#C89B5A]" />}
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[#EADBC8]">
                <a href={isHome ? "#contact" : "/#contact"} onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full border-[#C89B5A] text-[#C89B5A] hover:bg-[#C89B5A] hover:text-white rounded-full">
                    Book Table
                  </Button>
                </a>
                <a href="/menu" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#C89B5A] text-white hover:bg-[#B88A4A] rounded-full">
                    Order Online
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
