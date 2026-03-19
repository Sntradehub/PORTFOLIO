import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../assets/images';

/**
 * Hero Component
 * 
 * The first section of the page that introduces the user.
 * It features a bold headline, a subheadline, and a professional image.
 */
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column: Text and Call to Action */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-gold-500/10 text-gold-400 text-xs font-bold uppercase tracking-widest mb-6">
            Strategist & Innovator
          </span>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6">
            Building Businesses. <br />
            <span className="gold-gradient">Securing Growth.</span> <br />
            Driving Innovation.
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
            Financial Consultant | Software Developer | Auditor | Entrepreneur. 
            Empowering global businesses with tech-driven strategies and financial excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="gold-button flex items-center justify-center gap-2 group">
              Work With Me <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#ventures" className="outline-button flex items-center justify-center">
              View My Work
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Image and Stats Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden glass-card p-2">
            <img 
              src={IMAGES.PROFILE} 
              alt="Sheriff Nnadozie" 
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Stats Badge */}
          <div className="absolute -bottom-6 -left-6 glass-card p-6 shadow-2xl">
            <p className="text-gold-400 font-bold text-3xl">10+</p>
            <p className="text-slate-400 text-xs uppercase tracking-widest">Years Experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
