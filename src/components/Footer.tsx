import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Twitter, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#05081a] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-electric to-transparent shadow-[0_0_20px_rgba(0,212,255,0.5)]"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Code2 className="w-8 h-8 text-cyan-electric" />
              <span className="font-display font-bold text-2xl tracking-tight">
                NexusCode <span className="text-cyan-electric">Academy</span>
              </span>
            </Link>
            <p className="text-soft-white/60 leading-relaxed">
              Empowering the next generation of African tech leaders through world-class coding education and mentorship.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-cyan-electric/20 rounded-lg transition-colors group">
                <Twitter className="w-5 h-5 group-hover:text-cyan-electric" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-cyan-electric/20 rounded-lg transition-colors group">
                <Linkedin className="w-5 h-5 group-hover:text-cyan-electric" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-cyan-electric/20 rounded-lg transition-colors group">
                <Youtube className="w-5 h-5 group-hover:text-cyan-electric" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-cyan-electric/20 rounded-lg transition-colors group">
                <Github className="w-5 h-5 group-hover:text-cyan-electric" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Courses', 'About Us', 'Instructors', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '')}`} className="text-soft-white/60 hover:text-cyan-electric transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Courses */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Top Courses</h4>
            <ul className="space-y-4">
              {['Web Development', 'Python for AI', 'Data Science', 'Cybersecurity', 'Machine Learning'].map((item) => (
                <li key={item}>
                  <Link to="/courses" className="text-soft-white/60 hover:text-cyan-electric transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-soft-white/60 mb-4">Stay ahead with the latest tech news and course updates.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-electric transition-colors"
              />
              <button className="btn-primary w-full">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-soft-white/40 text-sm italic">
            © 2025 NexusCode Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-sm text-soft-white/40">
            <Link to="/privacy" className="hover:text-cyan-electric transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cyan-electric transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-cyan-electric text-navy-deep rounded-full shadow-glow-cyan hover:scale-110 active:scale-95 transition-all z-40"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </footer>
  );
}
