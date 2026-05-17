import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">Get In <span className="text-cyan-electric">Touch</span></h1>
            <p className="text-xl text-soft-white/60 max-w-2xl mx-auto">
              Have questions about our programs or enrollment? Our team is here to help you start your tech journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card"
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                  <div className="w-16 h-16 bg-cyan-electric/20 rounded-full flex items-center justify-center mb-4">
                    <Send className="w-8 h-8 text-cyan-electric" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-soft-white/60">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-soft-white/60">Full Name</label>
                       <input type="text" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-soft-white/60">Email Address</label>
                       <input type="email" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-soft-white/60">Subject</label>
                    <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors appearance-none">
                      <option className="bg-navy-deep">Course Inquiry</option>
                      <option className="bg-navy-deep">Partnership</option>
                      <option className="bg-navy-deep">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-soft-white/60">Message</label>
                    <textarea required rows={5} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors resize-none"></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-cyan-electric/10 rounded-2xl">
                    <MapPin className="w-6 h-6 text-cyan-electric" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Visit Us</h4>
                    <p className="text-soft-white/60">123 Tech Avenue, Victoria Island, Lagos, Nigeria</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 bg-cyan-electric/10 rounded-2xl">
                    <Mail className="w-6 h-6 text-cyan-electric" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Email Us</h4>
                    <p className="text-soft-white/60">admissions@nexuscode.edu.ng<br />support@nexuscode.edu.ng</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 bg-cyan-electric/10 rounded-2xl">
                    <Phone className="w-6 h-6 text-cyan-electric" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Call Us</h4>
                    <p className="text-soft-white/60">+234 (0) 800 123 4567<br />+234 (0) 800 987 6543</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-6">Follow Our Journey</h4>
                <div className="flex items-center gap-4">
                  {[Facebook, Twitter, Linkedin, Github].map((Icon, i) => (
                    <a key={i} href="#" className="p-4 bg-white/5 hover:bg-cyan-electric hover:text-navy-deep rounded-2xl transition-all">
                      <Icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
