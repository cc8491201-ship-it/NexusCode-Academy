import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, CheckCircle2, Star, Users, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.05)_0%,transparent_70%)]">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-electric/10 border border-cyan-electric/20 rounded-full">
              <span className="animate-pulse">🚀</span>
              <span className="text-xs font-bold text-cyan-electric uppercase tracking-wider">#1 Rated Tech School in Lagos</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight">
              Build the <span className="text-gradient">Future.</span> <br />
              Learn to <span className="text-cyan-electric">Code</span> Today.
            </h1>
            
            <p className="text-lg text-soft-white/60 max-w-lg leading-relaxed">
              Master the most in-demand tech skills with expert-led courses designed to take you from beginner to job-ready professional.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link to="/courses" className="btn-primary flex items-center gap-2 group">
                Explore Courses <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn-secondary flex items-center gap-2">
                <Play className="w-4 h-4 fill-cyan-electric" /> Watch Demo
              </button>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-8 border-t border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-soft-white">
                  <Users className="w-5 h-5 text-cyan-electric" />
                  <span className="font-display font-bold text-xl">10k+</span>
                </div>
                <p className="text-xs text-soft-white/40 uppercase tracking-widest">Students</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-soft-white">
                  <Star className="w-5 h-5 text-cyan-electric" />
                  <span className="font-display font-bold text-xl">95%</span>
                </div>
                <p className="text-xs text-soft-white/40 uppercase tracking-widest">Placement</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-soft-white">
                  <GraduationCap className="w-5 h-5 text-cyan-electric" />
                  <span className="font-display font-bold text-xl">50+</span>
                </div>
                <p className="text-xs text-soft-white/40 uppercase tracking-widest">Courses</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Editor Mockup */}
            <div className="glass-card p-0 overflow-hidden shadow-2xl border-white/20 select-none">
              <div className="bg-white/10 px-4 py-2 flex items-center gap-2 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                <span className="ml-4 text-xs text-soft-white/40 font-mono italic">NexusCode IDE v2.0.5</span>
              </div>
              <div className="p-8 font-mono text-sm space-y-2">
                <div className="flex gap-4">
                  <span className="text-soft-white/20">01</span>
                  <span className="text-blue-400">const</span> <span className="text-cyan-electric">nexus</span> = <span className="text-yellow-400">new</span> <span className="text-purple-400">Academy</span>();
                </div>
                <div className="flex gap-4">
                  <span className="text-soft-white/20">02</span>
                  <span className="text-soft-white/40">nexus.learn(&apos;javascript&apos;, &apos;AI&apos;);</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-soft-white/20">03</span>
                  <span className="text-blue-400">await</span> <span className="text-cyan-electric">nexus</span>.<span className="text-green-400">graduate</span>();
                </div>
                <div className="flex gap-4">
                  <span className="text-soft-white/20">04</span>
                  <span className="text-blue-400">return</span> <span className="text-orange-400">&apos;Success!&apos;</span>;
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass-card py-2 px-4 shadow-glow-cyan"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-electric" />
                <span className="text-sm font-bold">Python Certified</span>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass-card py-2 px-4 shadow-glow-gold"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></div>
                <span className="text-sm font-bold">Live AI Mentoring</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
