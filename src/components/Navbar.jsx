import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

/**
 * Navbar Component
 * 
 * This component handles the navigation bar at the top of the page.
 * It changes background color when the user scrolls and includes
 * a mobile-responsive menu.
 */
const Navbar = () => {
  // State to track if the user has scrolled down
  const [isScrolled, setIsScrolled] = useState(false);
  // State to track if the mobile menu is open
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Effect to handle scroll events and update the navbar background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation links array for easy maintenance
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Ventures', href: '#ventures' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy-950/90 backdrop-blur-lg py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a href="#" className="text-2xl font-serif font-bold tracking-tighter">
          SHERIFF<span className="text-gold-500">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          {/* Call to Action Button */}
          <a href="#contact" className="gold-button !py-2 !px-6 text-sm">
            Consult Now
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button className="md:hidden text-slate-200" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu (Animated with Motion) */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-b border-white/10 py-8 px-6 flex flex-col space-y-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-slate-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="gold-button w-full text-center" onClick={() => setMobileMenuOpen(false)}>
            Consult Now
          </a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
