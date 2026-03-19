import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

/**
 * Testimonials Component
 * 
 * Displays feedback from satisfied clients.
 */
const Testimonials = () => {
  // Array of client testimonials
  const testimonials = [
    {
      name: "Kwame Mensah",
      role: "CEO, TechFlow Solutions",
      text: "Sheriff's dual expertise in finance and software is rare. He helped us automate our auditing process, saving us hundreds of hours annually.",
    },
    {
      name: "Abena Osei",
      role: "Founder, GreenLeaf Retail",
      text: "STH Consult transformed our business strategy. We went from struggling with compliance to being a market leader in our niche.",
    },
    {
      name: "David Boateng",
      role: "Director, SN Trade Partner",
      text: "Working with SN Trade Hub has been a game-changer for our distribution network. Sheriff's vision for digital trade in Ghana is inspiring.",
    },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Client Feedback</h2>
          <p className="text-slate-400">Trusted by industry leaders across West Africa and beyond.</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 relative"
            >
              {/* Decorative Quote Icon */}
              <Quote className="text-gold-500/20 absolute top-8 right-8" size={48} />
              {/* Testimonial Text */}
              <p className="text-slate-300 italic mb-8 relative z-10">
                "{t.text}"
              </p>
              {/* Client Name and Role */}
              <div>
                <p className="font-bold text-lg">{t.name}</p>
                <p className="text-gold-500 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
