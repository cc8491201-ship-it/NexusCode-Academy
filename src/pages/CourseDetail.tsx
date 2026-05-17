import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Clock, BookOpen, Globe, CheckCircle2, ChevronDown, Play, Share2, ShieldCheck, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

const CURRICULUM = [
  {
    title: 'Foundations & Tooling',
    lessons: ['Welcome to the Bootcamp', 'Setting up VS Code & Terminal', 'Git & GitHub Masterclass'],
    duration: '2 hours',
  },
  {
    title: 'Mastering Frontend Development',
    lessons: ['HTML5 Semantic Markup', 'CSS3 & CSS Grid/Flexbox', 'Tailwind CSS for High-End Design'],
    duration: '15 hours',
  },
  {
    title: 'JavaScript Deep Dive',
    lessons: ['ES6+ Syntax Essentials', 'Asynchronous Programming (Async/Await)', 'DOM Manipulation & APIs'],
    duration: '20 hours',
  },
  {
    title: 'Modern React Framework',
    lessons: ['Component Architecture', 'Hooks (useState, useEffect, custom hooks)', 'State Management with Redux/Zustand'],
    duration: '25 hours',
  },
];

export default function CourseDetail() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-soft-white/40 uppercase font-bold tracking-widest mb-8">
           <span>Home</span> / <span>Courses</span> / <span className="text-cyan-electric">Full-Stack Bootcamp</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
           {/* Left Content */}
           <div className="flex-1 space-y-12">
              <div className="space-y-6">
                 <h1 className="text-4xl lg:text-6xl font-display font-bold leading-tight">Full-Stack Web Development Bootcamp</h1>
                 <p className="text-xl text-soft-white/60 leading-relaxed">Master modern web development from ground zero. Build production-grade applications with React, Node, and Tailwind CSS.</p>
                 
                 <div className="flex flex-wrap items-center gap-6 pt-4">
                    <div className="flex items-center gap-2">
                       <div className="flex items-center gap-0.5 text-accent-gold">
                          <Star className="w-4 h-4 fill-accent-gold" />
                          <Star className="w-4 h-4 fill-accent-gold" />
                          <Star className="w-4 h-4 fill-accent-gold" />
                          <Star className="w-4 h-4 fill-accent-gold" />
                          <Star className="w-4 h-4 fill-accent-gold/20" />
                       </div>
                       <span className="text-sm font-bold">4.8 (1,240 reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-soft-white/60">
                       <Globe className="w-4 h-4" /> English, Yoruba, Hausa
                    </div>
                    <div className="text-sm text-soft-white/40 font-medium">Last updated: May 15, 2025</div>
                 </div>

                 <div className="flex items-center gap-4 p-4 glass-card border-none bg-white/5 inline-flex">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=100&h=100" alt="David Chen" />
                    </div>
                    <div>
                       <p className="text-xs text-soft-white/40 font-bold uppercase tracking-widest leading-none mb-1">Lead Instructor</p>
                       <p className="font-bold text-lg">Dr. David Chen</p>
                    </div>
                 </div>
              </div>

              {/* Video Preview */}
              <div className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-video glass-card border-white/20 p-0 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-50 contrast-125" alt="Course Preview" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-cyan-electric text-navy-deep flex items-center justify-center shadow-glow-cyan animate-pulse">
                       <Play className="w-10 h-10 fill-navy-deep translate-x-1" />
                    </div>
                 </div>
                 <div className="absolute bottom-8 left-8">
                    <p className="text-lg font-display font-bold tracking-tight">Preview this course (3:45)</p>
                 </div>
              </div>

              {/* Tabs */}
              <div className="space-y-8">
                 <div className="flex gap-8 border-b border-white/10">
                    {['Overview', 'Curriculum', 'Instructor', 'Reviews'].map(tab => (
                      <button 
                        key={tab} 
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
                          activeTab === tab ? "text-cyan-electric" : "text-soft-white/40 hover:text-soft-white"
                        )}
                      >
                         {tab}
                         {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-electric shadow-glow-cyan" />}
                      </button>
                    ))}
                 </div>

                 <div className="min-h-[400px]">
                    {activeTab === 'Overview' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                         <div className="glass-card p-10 space-y-6">
                            <h3 className="text-2xl font-bold">What you&apos;ll learn</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               {[
                                 'Build full-stack applications with React & Node.js',
                                 'Master CSS layouts and modern styling with Tailwind',
                                 'Design and implement secure RESTful APIs',
                                 'Work with SQL and NoSQL databases professionally',
                                 'Deploy your apps to AWS and Vercel',
                                 'Master Git workflow and team collaboration',
                                 'Implement Auth & Security best practices',
                                 'Real-world project management for developers'
                               ].map((item, i) => (
                                 <div key={i} className="flex gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-cyan-electric shrink-0" />
                                    <span className="text-sm text-soft-white/80">{item}</span>
                                 </div>
                               ))}
                            </div>
                         </div>

                         <div className="space-y-4">
                            <h3 className="text-2xl font-bold">Description</h3>
                            <p className="text-soft-white/60 leading-relaxed text-lg">
                               This isn&apos;t just another tutorial. We focus on engineering foundations. You will learn not just HOW to code, but WHY certain architectures work better than others. By the end of this 24-week journey, you will have 4 production-grade projects in your portfolio that attract top-tier recruiters.
                            </p>
                         </div>
                      </motion.div>
                    )}

                    {activeTab === 'Curriculum' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                         {CURRICULUM.map((section, idx) => (
                            <div key={idx} className="glass-card p-0 overflow-hidden">
                               <button 
                                 onClick={() => setExpandedSection(expandedSection === idx ? null : idx)}
                                 className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                               >
                                  <div className="text-left">
                                     <p className="text-xs font-bold text-cyan-electric uppercase mb-1">Section {idx + 1}</p>
                                     <h4 className="text-lg font-bold">{section.title}</h4>
                                  </div>
                                  <div className="flex items-center gap-6">
                                     <span className="text-sm text-soft-white/40">{section.duration}</span>
                                     <ChevronDown className={cn("w-5 h-5 transition-transform", expandedSection === idx && "rotate-180")} />
                                  </div>
                               </button>
                               <AnimatePresence>
                                  {expandedSection === idx && (
                                    <motion.div 
                                      initial={{ height: 0 }}
                                      animate={{ height: 'auto' }}
                                      exit={{ height: 0 }}
                                      className="overflow-hidden bg-white/[0.02]"
                                    >
                                       <div className="p-6 pt-0 space-y-4">
                                          {section.lessons.map((lesson, lIdx) => (
                                            <div key={lIdx} className="flex items-center gap-4 py-2 border-t border-white/5 first:border-none">
                                               <Play className="w-4 h-4 text-cyan-electric" />
                                               <span className="text-sm text-soft-white/70">{lesson}</span>
                                               <span className="ml-auto text-xs text-soft-white/30">12:30</span>
                                            </div>
                                          ))}
                                       </div>
                                    </motion.div>
                                  )}
                               </AnimatePresence>
                            </div>
                         ))}
                      </motion.div>
                    )}
                 </div>
              </div>
           </div>

           {/* Sidebar Card */}
           <div className="lg:w-96 space-y-8">
              <div className="glass-card bg-navy-deep sticky top-32 border-white/20 p-8 space-y-8 shadow-2xl">
                 <div className="space-y-4">
                    <div className="flex items-end gap-2">
                       <span className="text-4xl font-display font-bold text-cyan-electric">$499</span>
                       <span className="text-lg text-soft-white/40 line-through mb-1">$899</span>
                       <span className="text-xs font-bold text-accent-gold bg-accent-gold/10 px-2 py-1 rounded ml-2 uppercase">45% OFF</span>
                    </div>
                    <p className="text-xs text-soft-white/40 text-center">Offer ends in 48 hours!</p>
                 </div>

                 <div className="space-y-4">
                    <button className="btn-primary w-full py-4 text-lg">Enroll Now</button>
                    <button className="btn-secondary w-full py-4 font-bold">Try Free Preview</button>
                 </div>

                 <div className="space-y-4 pt-8 border-t border-white/10">
                    <h5 className="font-bold">This course includes:</h5>
                    <ul className="space-y-4">
                       <li className="flex gap-3 text-sm text-soft-white/60 items-center">
                          <Play className="w-4 h-4 text-cyan-electric" /> 150+ hours HD video
                       </li>
                       <li className="flex gap-3 text-sm text-soft-white/60 items-center">
                          <ShieldCheck className="w-4 h-4 text-cyan-electric" /> Full lifetime access
                       </li>
                       <li className="flex gap-3 text-sm text-soft-white/60 items-center">
                          <Award className="w-4 h-4 text-cyan-electric" /> Certificate of completion
                       </li>
                       <li className="flex gap-3 text-sm text-soft-white/60 items-center">
                          <RefreshCw className="w-4 h-4 text-cyan-electric" /> 30-day money-back guarantee
                       </li>
                    </ul>
                 </div>

                 <div className="flex items-center justify-center gap-6 pt-4">
                    <button className="text-xs font-bold text-soft-white/40 hover:text-cyan-electric flex items-center gap-1 transition-colors">
                       <Share2 className="w-3 h-3" /> Share Course
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
