import { motion } from 'motion/react';
import { Briefcase, Globe, ShieldCheck, Code, CheckCircle2 } from 'lucide-react';

/**
 * About Component
 * 
 * Provides a detailed biography and highlights key professional roles.
 */
const About = () => {
  return (
    <section id="about" className="py-24 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column: Biography and Key Expertise */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-serif font-bold">About Sheriff Nnadozie</h2>
            <div className="w-20 h-1 bg-gold-500" />
            <p className="text-lg text-slate-300 leading-relaxed">
              Based in Ghana and working with global clients, I am a multi-disciplinary professional blending financial rigor with technological innovation. As the founder of <span className="text-gold-400 font-semibold">STH Consult</span> and owner of <span className="text-gold-400 font-semibold">SN Trade Hub</span>, I've dedicated my career to helping businesses scale securely and efficiently.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              My expertise spans auditing, fraud prevention, and full-stack software development. This unique combination allows me to not only identify business risks but also build the technological solutions needed to mitigate them.
            </p>
            {/* List of Skills with Checkmarks */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                "Strategic Auditing",
                "Custom Software",
                "Risk Management",
                "Business Scaling"
              ].map((skill) => (
                <div key={skill} className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold-500" size={20} />
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Role Highlight Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="glass-card p-8 text-center transform hover:-translate-y-2 transition-transform">
                <Briefcase className="mx-auto text-gold-500 mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Founder</h3>
                <p className="text-slate-400 text-sm">STH Consult</p>
              </div>
              <div className="glass-card p-8 text-center transform hover:-translate-y-2 transition-transform bg-gold-500/5 border-gold-500/20">
                <Globe className="mx-auto text-gold-500 mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Operator</h3>
                <p className="text-slate-400 text-sm">SN Trade Hub</p>
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="glass-card p-8 text-center transform hover:-translate-y-2 transition-transform">
                <ShieldCheck className="mx-auto text-gold-500 mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Auditor</h3>
                <p className="text-slate-400 text-sm">Certified Expert</p>
              </div>
              <div className="glass-card p-8 text-center transform hover:-translate-y-2 transition-transform">
                <Code className="mx-auto text-gold-500 mb-4" size={32} />
                <h3 className="font-bold text-xl mb-2">Developer</h3>
                <p className="text-slate-400 text-sm">Full-Stack Tech</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
