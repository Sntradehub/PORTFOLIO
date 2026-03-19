import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, MessageCircle, Twitter, CheckCircle2, Send } from 'lucide-react';

/**
 * Contact Component
 * 
 * Handles the contact form submission via Formspree.
 * Includes contact details and social media links.
 */
const Contact = () => {
  // State to track the status of the form submission
  const [formStatus, setFormStatus] = useState('idle');

  /**
   * Handles the form submission event.
   * Sends form data to Formspree and updates the UI based on the response.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      // Sending data to Formspree endpoint
      const response = await fetch('https://formspree.io/f/meervwyl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        // Success: Reset form and show success message
        setFormStatus('success');
        form.reset();
        // Reset status back to 'idle' after 5 seconds to allow another message
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        // Error: Show error message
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
          {/* Left Column: Contact Information and Social Links */}
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Let's Build Something Great</h2>
            <p className="text-slate-400 text-lg mb-10">
              Whether you're looking for strategic financial advice, custom software, or business growth consulting, I'm here to help you scale.
            </p>
            
            {/* Contact Details (Email and Phone) */}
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

            {/* Social Media Links */}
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

          {/* Right Column: Contact Form */}
          <div className="glass-card p-10">
            {formStatus === 'success' ? (
              // Success Message (Animated with Motion)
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
              // Contact Form
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-6">
                  {/* Name Input */}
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
                  {/* Email Input */}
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
                {/* Subject Selection */}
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
                {/* Message Textarea */}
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
                
                {/* Error Message */}
                {formStatus === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again or email directly.</p>
                )}

                {/* Submit Button */}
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

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/233240000000"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gold-500 text-navy-950 rounded-full shadow-2xl flex items-center justify-center hover:bg-gold-400 transition-all group"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
        {/* Tooltip/Label that appears on hover */}
        <span className="absolute right-full mr-4 bg-navy-900 text-white text-xs font-bold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
          Chat with Sheriff
        </span>
      </motion.a>
    </section>
  );
};

export default Contact;
