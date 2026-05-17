import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code2, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = [
  { title: 'Web Development', desc: 'Build modern responsive websites', icon: '🌐' },
  { title: 'Data Science', desc: 'Master data analysis & ML', icon: '📊' },
  { title: 'Cybersecurity', desc: 'Protect digital assets', icon: '🛡️' },
  { title: 'AI & ML', desc: 'Future of intelligent systems', icon: '🤖' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
      isScrolled ? 'bg-navy-deep/80 backdrop-blur-lg py-3 border-white/10' : 'bg-transparent py-5 border-transparent'
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-cyan-electric/20 rounded-lg group-hover:bg-cyan-electric/30 transition-colors">
            <Code2 className="w-6 h-6 text-cyan-electric" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            NexusCode <span className="text-cyan-electric">Academy</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className={cn('text-soft-white hover:text-cyan-electric transition-colors', location.pathname === '/' && 'text-cyan-electric')}>Home</Link>
          
          <div 
            className="relative group py-2"
            onMouseEnter={() => setShowMegaMenu(true)}
            onMouseLeave={() => setShowMegaMenu(false)}
          >
            <Link to="/courses" className={cn('flex items-center gap-1 text-soft-white hover:text-cyan-electric transition-colors', location.pathname.startsWith('/courses') && 'text-cyan-electric')}>
              Courses <ChevronDown className="w-4 h-4" />
            </Link>
            
            <AnimatePresence>
              {showMegaMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-navy-deep border border-white/10 rounded-2xl p-6 shadow-2xl mt-2"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {CATEGORIES.map((cat) => (
                      <Link key={cat.title} to="/courses" className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                        <span className="text-2xl">{cat.icon}</span>
                        <div>
                          <h4 className="font-display font-bold text-soft-white group-hover:text-cyan-electric transition-colors">{cat.title}</h4>
                          <p className="text-sm text-soft-white/60">{cat.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/about" className={cn('text-soft-white hover:text-cyan-electric transition-colors', location.pathname === '/about' && 'text-cyan-electric')}>About</Link>
          <Link to="/instructors" className={cn('text-soft-white hover:text-cyan-electric transition-colors', location.pathname === '/instructors' && 'text-cyan-electric')}>Instructors</Link>
          <Link to="/blog" className={cn('text-soft-white hover:text-cyan-electric transition-colors', location.pathname === '/blog' && 'text-cyan-electric')}>Blog</Link>
          <Link to="/contact" className={cn('text-soft-white hover:text-cyan-electric transition-colors', location.pathname === '/contact' && 'text-cyan-electric')}>Contact</Link>
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link to="/auth" className="btn-ghost">Login</Link>
          <Link to="/courses" className="btn-primary">Enroll Now</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-soft-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-deep border-b border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              <Link to="/" className="text-xl font-bold">Home</Link>
              <Link to="/courses" className="text-xl font-bold">Courses</Link>
              <Link to="/about" className="text-xl font-bold">About</Link>
              <Link to="/instructors" className="text-xl font-bold">Instructors</Link>
              <Link to="/blog" className="text-xl font-bold">Blog</Link>
              <Link to="/contact" className="text-xl font-bold">Contact</Link>
              <div className="flex flex-col gap-4 mt-4">
                <Link to="/auth" className="btn-secondary text-center">Login</Link>
                <Link to="/courses" className="btn-primary text-center">Enroll Now</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
