import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/eh-eye hospital.png";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#facilities", label: "Facilities" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Active section detection
      const sections = navLinks.map(link => link.href.substring(1));
      let current = "home";
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
          }
        }
      });
      
      setActiveSection(current);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      // Smooth scroll with offset for fixed header
      const offset = 80; // Adjust based on your header height
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Update URL hash without scrolling
      window.history.pushState(null, '', href);
    } else if (href === "#home") {
      // Scroll to top if it's home
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      window.history.pushState(null, '', href);
    }
  };

  // Handle initial hash on page load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }, 100);
    }
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-3 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center"
          >
            <img
              src={logo}
              alt="EH Eye Hospital Logo"
              className={`h-12 md:h-16 w-auto transition-all duration-300 ${
                isScrolled ? "" : "brightness-0 invert"
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative text-sm font-medium transition-colors duration-300 px-2 py-1 rounded-lg ${
                    isScrolled
                      ? `${
                          isActive 
                            ? "text-[#E84D3D] font-semibold" 
                            : "text-muted-foreground hover:text-foreground"
                        }`
                      : `${
                          isActive
                            ? "text-white font-semibold bg-white/10"
                            : "text-white/80 hover:text-white"
                        }`
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E84D3D]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a href="tel:+918075160061">
              <Button
                size="sm"
                className="gap-2 text-white bg-[#E84D3D] hover:bg-[#D43C2C] shadow-md hover:shadow-lg transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>+91 8075160061</span>
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex h-10 w-10 items-center justify-center rounded-lg lg:hidden transition-colors ${
              isScrolled
                ? "bg-gray-100 text-foreground hover:bg-gray-200"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 lg:hidden mt-1"
            >
              <div className="mx-4 rounded-xl border border-border bg-background shadow-xl backdrop-blur-md">
                <div className="flex flex-col p-2">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href.substring(1);
                    return (
                      <button
                        key={link.href}
                        onClick={() => handleNavClick(link.href)}
                        className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-[#E84D3D]/10 text-[#E84D3D] font-semibold"
                            : "text-foreground hover:bg-secondary"
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                  
                  {/* Mobile CTA */}
                  <div className="border-t border-border mt-2 pt-2 px-4 pb-3">
                    <a href="tel:+918075160061" className="w-full">
                      <Button
                        className="w-full gap-2 text-white bg-[#E84D3D] hover:bg-[#D43C2C]"
                        size="sm"
                      >
                        <Phone className="h-4 w-4" />
                        <span className="font-semibold">+91 8075160061</span>
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;