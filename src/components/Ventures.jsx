import { motion } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { IMAGES } from '../assets/images';

/**
 * Ventures Component
 * 
 * Highlights key business ventures like STH Consult and SN Trade Hub.
 */
const Ventures = () => {
  // Array of ventures with detailed information
  const ventures = [
    {
      name: "STH Consult",
      tag: "Consulting",
      desc: "A premier business consulting firm helping SMEs navigate complex financial landscapes and stay compliant while scaling.",
      image: IMAGES.STH_CONSULT,
      link: "#"
    },
    {
      name: "SN Trade Hub",
      tag: "E-Commerce",
      desc: "A dynamic digital marketplace connecting buyers and sellers across Ghana, driving the future of digital trade.",
      image: IMAGES.SN_TRADE_HUB,
      link: "#"
    }
  ];

  return (
    <section id="ventures" className="py-24 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header with "View All" Link */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-4">Key Ventures</h2>
            <p className="text-slate-400 max-w-xl">
              Driving impact through specialized business units focused on consulting and digital commerce.
            </p>
          </div>
          <a href="#" className="text-gold-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All Projects <ArrowRight size={20} />
          </a>
        </div>

        {/* Ventures Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {ventures.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl"
            >
              {/* Venture Image with Overlay */}
              <div className="aspect-video overflow-hidden">
                <img 
                  src={v.image} 
                  alt={v.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Venture Details Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent p-10 flex flex-col justify-end">
                <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">{v.tag}</span>
                <h3 className="text-3xl font-bold mb-4">{v.name}</h3>
                <p className="text-slate-300 mb-6 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {v.desc}
                </p>
                <a href={v.link} className="flex items-center gap-2 text-white font-medium hover:text-gold-400 transition-colors">
                  Visit Venture <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ventures;
