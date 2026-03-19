import { motion } from 'motion/react';
import { Briefcase, BarChart3, ShieldCheck, Globe, Code, ExternalLink } from 'lucide-react';

/**
 * Services Component
 * 
 * Lists the core services offered.
 * Includes a call-to-action link to the ecommerce site.
 */
const Services = () => {
  // Array of services with icons and descriptions
  const services = [
    {
      title: "Business Consulting",
      desc: "Strategic guidance for SMEs to optimize operations and drive sustainable growth.",
      icon: <Briefcase size={32} />,
    },
    {
      title: "Financial Advisory & Auditing",
      desc: "Comprehensive financial reviews and auditing services to ensure compliance and transparency.",
      icon: <BarChart3 size={32} />,
    },
    {
      title: "Fraud Prevention & Risk Management",
      desc: "Identifying vulnerabilities and implementing robust security frameworks to protect your assets.",
      icon: <ShieldCheck size={32} />,
    },
    {
      title: "Inventory & Operations Management",
      desc: "Streamlining supply chains and internal processes for maximum efficiency.",
      icon: <Globe size={32} />,
    },
    {
      title: "Software & Web Development",
      desc: "Building custom, scalable digital solutions tailored to your specific business needs.",
      icon: <Code size={32} />,
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Core Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Providing a holistic approach to business success through a blend of financial intelligence and technical innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 group hover:bg-gold-500/5 transition-all duration-500"
            >
              <div className="text-gold-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action: Ecommerce Link */}
        <div className="text-center">
          <a 
            href="https://sntradehub.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="gold-button inline-flex items-center gap-2 group"
          >
            Visit My Ecommerce Site <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
