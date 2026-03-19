import { motion } from 'motion/react';
import { 
  Briefcase, 
  Code, 
  ShieldCheck, 
  BarChart3, 
  Globe, 
  ArrowRight,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Menu,
  X,
  Quote,
  Send
} from 'lucide-react';
import { useState, useEffect, useCallback, useRef } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        <a href="#" className="text-2xl font-serif font-bold tracking-tighter">
          SHERIFF<span className="text-gold-500">.</span>
        </a>

        {/* Desktop Nav */}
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
          <a href="#contact" className="gold-button !py-2 !px-6 text-sm">
            Consult Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-200" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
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

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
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

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden glass-card p-2">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
              alt="Sheriff Nnadozie" 
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 glass-card p-6 shadow-2xl">
            <p className="text-gold-400 font-bold text-3xl">10+</p>
            <p className="text-slate-400 text-xs uppercase tracking-widest">Years Experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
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
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" size={20} />
                <span className="text-sm font-medium">Strategic Auditing</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" size={20} />
                <span className="text-sm font-medium">Custom Software</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" size={20} />
                <span className="text-sm font-medium">Risk Management</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" size={20} />
                <span className="text-sm font-medium">Business Scaling</span>
              </div>
            </div>
          </motion.div>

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

const Services = () => {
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
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Core Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Providing a holistic approach to business success through a blend of financial intelligence and technical innovation.
          </p>
        </div>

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

const Gallery = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800", title: "Corporate Strategy" },
    { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800", title: "Tech Innovation" },
    { src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800", title: "Business Leadership" },
    { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800", title: "Financial Auditing" },
    { src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800", title: "Software Development" },
    { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800", title: "Strategic Planning" },
  ];

  return (
    <section id="gallery" className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Gallery</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A visual journey through my professional ventures, speaking engagements, and technological projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-xl glass-card"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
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

const Ventures = () => {
  const ventures = [
    {
      name: "STH Consult",
      tag: "Consulting",
      desc: "A premier business consulting firm helping SMEs navigate complex financial landscapes and stay compliant while scaling.",
      image: "https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800",
      link: "#"
    },
    {
      name: "SN Trade Hub",
      tag: "E-Commerce",
      desc: "A dynamic digital marketplace connecting buyers and sellers across Ghana, driving the future of digital trade.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
      link: "#"
    }
  ];

  return (
    <section id="ventures" className="py-24 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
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

        <div className="grid md:grid-cols-2 gap-12">
          {ventures.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={v.image} 
                  alt={v.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                  referrerPolicy="no-referrer"
                />
              </div>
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

const Stats = () => {
  const stats = [
    { label: "Businesses Consulted", value: "150+" },
    { label: "Projects Completed", value: "200+" },
    { label: "Years Experience", value: "10+" },
    { label: "Clients Served", value: "500+" },
  ];

  return (
    <section className="py-20 bg-gold-500">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center text-navy-950">
              <p className="text-5xl font-serif font-bold mb-2">{s.value}</p>
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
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
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Client Feedback</h2>
          <p className="text-slate-400">Trusted by industry leaders across West Africa and beyond.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 relative"
            >
              <Quote className="text-gold-500/20 absolute top-8 right-8" size={48} />
              <p className="text-slate-300 italic mb-8 relative z-10">
                "{t.text}"
              </p>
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

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formspree.io/f/meervwyl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setFormStatus('success');
        form.reset();
        // Reset status after 5 seconds
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Let's Build Something Great</h2>
            <p className="text-slate-400 text-lg mb-10">
              Whether you're looking for strategic financial advice, custom software, or business growth consulting, I'm here to help you scale.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Email Me</p>
                  <p className="text-lg">contact@sheriffnnadozie.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Call Me</p>
                  <p className="text-lg">+233 (0) 24 000 0000</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-all" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://wa.me/233240000000" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-all" title="WhatsApp">
                <MessageCircle size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-all" title="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="glass-card p-10">
            {formStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-400">Thank you for reaching out. Sheriff will get back to you shortly.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 text-gold-400 font-semibold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Name</label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Subject</label>
                  <select 
                    name="subject"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 outline-none transition-colors appearance-none"
                  >
                    <option className="bg-navy-900">Business Consulting</option>
                    <option className="bg-navy-900">Software Development</option>
                    <option className="bg-navy-900">Auditing Services</option>
                    <option className="bg-navy-900">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Message</label>
                  <textarea 
                    required
                    name="message"
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                {formStatus === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again or email directly.</p>
                )}

                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="gold-button w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? (
                    <>Sending...</>
                  ) : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <a href="#" className="text-2xl font-serif font-bold tracking-tighter mb-4 block">
              SHERIFF<span className="text-gold-500">.</span>
            </a>
            <p className="text-slate-500 text-sm max-w-xs">
              Building the future of business in Ghana through strategy, tech, and financial excellence.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-gold-400 transition-colors">About</a>
            <a href="#services" className="hover:text-gold-400 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a>
            <a href="#ventures" className="hover:text-gold-400 transition-colors">Ventures</a>
            <a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Sheriff Nnadozie. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Ventures />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
