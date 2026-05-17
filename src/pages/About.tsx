import React from 'react';
import { Target, Eye, TrendingUp, Users, Shield, Globe } from 'lucide-react';
import { motion } from 'motion/react';

const STATS = [
  { label: 'Students Trained', value: '10,000+' },
  { label: 'Expert Courses', value: '50+' },
  { label: 'Employment Rate', value: '95%' },
  { label: 'African Countries', value: '12' },
];

const VALUES = [
  { icon: Target, title: 'Innovation', desc: 'Staying at the forefront of technological trends.' },
  { icon: Shield, title: 'Integrity', desc: 'Honest, ethical and professional conduct always.' },
  { icon: Users, title: 'Community', desc: 'Fostering a supportive ecosystem of learners.' },
  { icon: Globe, title: 'Accessibility', desc: 'World-class tech education for everyone.' },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-display font-bold"
          >
            Our <span className="text-gradient">Story</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-soft-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            NexusCode Academy was founded with a single mission: to equip the next generation with the technical skills needed to lead in the global digital economy.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-10 space-y-4"
          >
            <div className="w-12 h-12 bg-cyan-electric/20 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-cyan-electric" />
            </div>
            <h3 className="text-3xl font-display font-bold">Our Vision</h3>
            <p className="text-soft-white/60 leading-relaxed">
              To be the premier technology hub in Africa, where every young mind has the tools, network, and guidance to build world-changing solutions.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-10 space-y-4 border-cyan-electric/20"
          >
            <div className="w-12 h-12 bg-accent-gold/20 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-accent-gold" />
            </div>
            <h3 className="text-3xl font-display font-bold">Our Mission</h3>
            <p className="text-soft-white/60 leading-relaxed">
              To provide accessible, industry-aligned tech education that bridges the gap between traditional learning and modern demand.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 border-y border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <div className="text-4xl lg:text-5xl font-display font-bold text-cyan-electric">{stat.value}</div>
              <p className="text-xs font-bold uppercase tracking-widest text-soft-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Core <span className="text-cyan-electric">Values</span></h2>
            <p className="text-soft-white/60">The principles that guide every session and student at our academy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((val) => (
              <div key={val.title} className="glass-card text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <val.icon className="w-8 h-8 text-cyan-electric" />
                </div>
                <h4 className="text-xl font-bold">{val.title}</h4>
                <p className="text-sm text-soft-white/60 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
