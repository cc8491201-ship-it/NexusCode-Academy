import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, Linkedin, Twitter, Github, ChevronRight, X } from 'lucide-react';
import { cn } from '../lib/utils';

const INSTRUCTORS = [
  {
    name: 'Dr. David Chen',
    role: 'Principal Web Architecture',
    rating: 4.9,
    students: '2.5k+',
    courses: 8,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400',
    bio: 'Former senior engineer at Google with over 15 years of experience in distributed systems and modern web frameworks.',
    specialty: 'Web Dev',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Head of Data Science',
    rating: 4.8,
    students: '1.8k+',
    courses: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=400&h=400',
    bio: 'Data wizard who worked on predictive modeling for global fintech leaders. Ph.D. in Applied Statistics.',
    specialty: 'Data Science',
  },
  {
    name: 'Marcus Thorne',
    role: 'Cybersecurity Expert',
    rating: 4.7,
    students: '3k+',
    courses: 6,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400',
    bio: 'Certified ethical hacker with a background in government-level defense systems and secure cloud infrastructure.',
    specialty: 'Cybersecurity',
  },
  {
    name: 'Elena Rodriguez',
    role: 'AI Research Lead',
    rating: 4.9,
    students: '5k+',
    courses: 4,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=400',
    bio: 'Leading researcher in neural networks and NLP. Passionate about democratizing AI through education.',
    specialty: 'AI & ML',
  },
  {
    name: 'James Wilson',
    role: 'Full-Stack Developer',
    rating: 4.8,
    students: '4.2k+',
    courses: 12,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=400&h=400',
    bio: 'React and Node.js specialist. Has built and scaled startups from MVP to Series B.',
    specialty: 'Web Dev',
  },
  {
    name: 'Leo Vance',
    role: 'UX/UI Design Director',
    rating: 4.6,
    students: '2k+',
    courses: 7,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=400&h=400',
    bio: 'Award-winning designer with a focus on human-centered interaction and futuristic visual language.',
    specialty: 'Design',
  },
];

const SPECIALTIES = ['All', 'Web Dev', 'Data Science', 'AI & ML', 'Cybersecurity', 'Design'];

export default function Instructors() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedInstructor, setSelectedInstructor] = useState<typeof INSTRUCTORS[0] | null>(null);

  const filtered = INSTRUCTORS.filter(ins => activeFilter === 'All' || ins.specialty === activeFilter);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
           <h1 className="text-4xl lg:text-5xl font-display font-bold">Learn From the <span className="text-cyan-electric">Best</span></h1>
           <p className="text-soft-white/60 max-w-xl mx-auto">Our instructors are industry veterans currently working at top tier tech companies like Microsoft, Google, and Meta.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {SPECIALTIES.map(spec => (
            <button 
              key={spec}
              onClick={() => setActiveFilter(spec)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold border transition-all",
                activeFilter === spec ? "bg-cyan-electric border-cyan-electric text-navy-deep shadow-glow-cyan" : "bg-white/5 border-white/10 text-soft-white/60 hover:border-cyan-electric/50"
              )}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filtered.map((ins, i) => (
              <motion.div 
                key={ins.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group cursor-pointer hover:border-cyan-electric/30"
                onClick={() => setSelectedInstructor(ins)}
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden p-1 bg-gradient-to-tr from-cyan-electric to-blue-500 shadow-glow-cyan group-hover:scale-110 transition-transform">
                     <img src={ins.image} alt={ins.name} className="w-full h-full object-cover rounded-full bg-navy-deep" />
                  </div>
                </div>

                <div className="text-center space-y-2">
                   <h3 className="text-xl font-display font-bold group-hover:text-cyan-electric transition-colors">{ins.name}</h3>
                   <p className="text-sm text-cyan-electric/80 font-medium uppercase tracking-widest">{ins.role}</p>
                   
                   <div className="flex items-center justify-center gap-4 pt-4">
                      <div className="text-center">
                         <div className="flex items-center gap-1 text-accent-gold justify-center">
                            <Star className="w-4 h-4 fill-accent-gold" />
                            <span className="text-sm font-bold">{ins.rating}</span>
                         </div>
                         <p className="text-[10px] uppercase text-soft-white/40 tracking-tighter">Rating</p>
                      </div>
                      <div className="text-center">
                         <div className="text-sm font-bold">{ins.students}</div>
                         <p className="text-[10px] uppercase text-soft-white/40 tracking-tighter">Students</p>
                      </div>
                      <div className="text-center">
                         <div className="text-sm font-bold">{ins.courses}</div>
                         <p className="text-[10px] uppercase text-soft-white/40 tracking-tighter">Courses</p>
                      </div>
                   </div>

                   <button className="btn-ghost w-full flex items-center justify-center gap-2 group/btn mt-4">
                      View Profile <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                   </button>
                </div>
              </motion.div>
           ))}
        </div>

        {/* Instructor Modal */}
        <AnimatePresence>
          {selectedInstructor && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedInstructor(null)}
                className="absolute inset-0 bg-navy-deep/90 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative glass-card border-white/20 w-full max-w-2xl bg-navy-deep p-10 max-h-[90vh] overflow-y-auto"
              >
                <button onClick={() => setSelectedInstructor(null)} className="absolute top-6 right-6 p-2 text-soft-white/40 hover:text-soft-white transition-colors">
                   <X className="w-6 h-6" />
                </button>

                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                  <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-cyan-electric shadow-glow-cyan">
                     <img src={selectedInstructor.image} alt={selectedInstructor.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-3xl font-display font-bold">{selectedInstructor.name}</h2>
                      <p className="text-cyan-electric font-medium uppercase tracking-widest">{selectedInstructor.role}</p>
                    </div>
                    <p className="text-soft-white/60 leading-relaxed italic">&quot;{selectedInstructor.bio}&quot;</p>
                    
                    <div className="flex items-center gap-4 py-4">
                       <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-cyan-electric/20 transition-colors"><Linkedin className="w-5 h-5 text-cyan-electric" /></a>
                       <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-cyan-electric/20 transition-colors"><Twitter className="w-5 h-5 text-cyan-electric" /></a>
                       <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-cyan-electric/20 transition-colors"><Github className="w-5 h-5 text-cyan-electric" /></a>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                       <h4 className="font-bold mb-4">Top Courses</h4>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-cyan-electric/30 transition-all cursor-pointer">
                             <p className="text-sm font-bold">Advanced {selectedInstructor.specialty} Masterclass</p>
                          </div>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-cyan-electric/30 transition-all cursor-pointer">
                             <p className="text-sm font-bold">Zero to Hero {selectedInstructor.specialty}</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <div className="mt-24 p-12 glass-card bg-gradient-to-br from-cyan-electric/10 to-blue-500/10 border-cyan-electric/20 text-center space-y-6">
           <h2 className="text-3xl font-display font-bold italic">Want to join our elite teaching team?</h2>
           <p className="text-soft-white/60 max-w-xl mx-auto">We are always looking for passionate industry experts to share their knowledge. Apply to become an instructor today.</p>
           <button className="btn-primary">Become an Instructor</button>
        </div>
      </div>
    </div>
  );
}
