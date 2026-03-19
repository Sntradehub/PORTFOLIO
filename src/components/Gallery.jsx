import { motion } from 'motion/react';
import { IMAGES } from '../assets/images';

/**
 * Gallery Component
 * 
 * A visual showcase of professional activities and projects.
 * Uses images from the assets folder.
 */
const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Gallery</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A visual journey through my professional ventures, speaking engagements, and technological projects.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.GALLERY.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-xl glass-card"
            >
              {/* Image with grayscale effect that clears on hover */}
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with image title on hover */}
              <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                <h3 className="text-xl font-bold text-white text-center">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
