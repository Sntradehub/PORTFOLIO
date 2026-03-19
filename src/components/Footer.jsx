/**
 * Footer Component
 * 
 * Displays the footer with logo, navigation links, and copyright information.
 */
const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo and Tagline Section */}
          <div className="text-center md:text-left">
            <a href="#" className="text-2xl font-serif font-bold tracking-tighter mb-4 block">
              SHERIFF<span className="text-gold-500">.</span>
            </a>
            <p className="text-slate-500 text-sm max-w-xs">
              Building the future of business in Ghana through strategy, tech, and financial excellence.
            </p>
          </div>
          
          {/* Footer Navigation Links */}
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-gold-400 transition-colors">About</a>
            <a href="#services" className="hover:text-gold-400 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a>
            <a href="#ventures" className="hover:text-gold-400 transition-colors">Ventures</a>
            <a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a>
          </div>

          {/* Copyright Information */}
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Sheriff Nnadozie. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
