import React from 'react';
import { motion } from 'motion/react';
import { Search, Tag, Calendar, User, Clock, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Tutorials', 'Career Tips', 'Industry News', 'Projects'];

const POSTS = [
  {
    title: 'How to Master React in 2025: A Roadmap',
    excerpt: 'React continues to dominate the frontend landscape. Here is how you can stay ahead of the curve...',
    author: 'James Wilson',
    date: 'May 12, 2025',
    readTime: '5 min read',
    category: 'Tutorials',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Future of AI in Web Development',
    excerpt: 'AI is changing how we build websites. From Copilot to auto-layout, what does the future hold for devs?',
    author: 'Elena Rodriguez',
    date: 'May 10, 2025',
    readTime: '8 min read',
    category: 'Industry News',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: '10 Tips for Your First Tech Interview',
    excerpt: 'Landing that first job is tough. We compiled the best advice from 50+ successful graduates...',
    author: 'Sarah Jenkins',
    date: 'May 08, 2025',
    readTime: '6 min read',
    category: 'Career Tips',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Building a Portfolio That Actually Gets You Hired',
    excerpt: 'Stop building cookie-cutter clones. Here is how to create projects that showcase real problem-solving...',
    author: 'David Chen',
    date: 'May 05, 2025',
    readTime: '10 min read',
    category: 'Projects',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Cybersecurity Checklist for 2025 Developers',
    excerpt: 'Security is no longer optional. Every developer must understand these 7 core principles...',
    author: 'Marcus Thorne',
    date: 'May 01, 2025',
    readTime: '7 min read',
    category: 'Tutorials',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Why Python is Still King for Data Science',
    excerpt: 'Despite new challengers, Python remains the undisputed leader in data analytics. Here is why...',
    author: 'Sarah Jenkins',
    date: 'April 28, 2025',
    readTime: '4 min read',
    category: 'Industry News',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Blog() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-16 space-y-6">
           <div className="inline-block px-4 py-1 bg-cyan-electric/10 rounded-full">
              <span className="text-xs font-bold text-cyan-electric uppercase tracking-widest">Learning Hub</span>
           </div>
           <h1 className="text-4xl lg:text-6xl font-display font-bold">Knowledge for the <span className="text-gradient">Next Generation</span></h1>
           <p className="text-soft-white/60 max-w-2xl mx-auto">Deep-dives into modern tech, career growth, and industry trends from the masters of the craft.</p>
        </div>

        {/* Categories & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 border-b border-white/5 pb-8">
           <div className="flex flex-wrap gap-3">
              {CATEGORIES.map(cat => (
                <button key={cat} className={cn("px-5 py-2 rounded-xl text-sm font-bold transition-all", cat === 'All' ? "bg-cyan-electric text-navy-deep shadow-glow-cyan" : "bg-white/5 text-soft-white/60 hover:bg-white/10")}>
                   {cat}
                </button>
              ))}
           </div>
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-soft-white/40" />
              <input type="text" placeholder="Search articles..." className="pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none w-full lg:w-80" />
           </div>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
           <div className="glass-card p-0 overflow-hidden flex flex-col lg:flex-row group hover:border-cyan-electric/30">
              <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
                 <img src={POSTS[0].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={POSTS[0].title} />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12 space-y-6 flex flex-col justify-center">
                 <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-cyan-electric">
                    <span>{POSTS[0].category}</span>
                    <span className="w-1 h-1 rounded-full bg-soft-white/20"></span>
                    <span className="text-soft-white/40">{POSTS[0].readTime}</span>
                 </div>
                 <h2 className="text-3xl lg:text-4xl font-display font-bold group-hover:text-cyan-electric transition-colors leading-tight">{POSTS[0].title}</h2>
                 <p className="text-soft-white/60 leading-relaxed text-lg">{POSTS[0].excerpt}</p>
                 <div className="flex items-center gap-4 pt-4">
                    <div className="w-10 h-10 rounded-full bg-white/10"></div>
                    <div>
                       <p className="text-sm font-bold">{POSTS[0].author}</p>
                       <p className="text-xs text-soft-white/40">{POSTS[0].date}</p>
                    </div>
                    <button className="ml-auto flex items-center gap-2 font-bold text-cyan-electric group/link">
                       Read Article <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {POSTS.slice(1).map((post, i) => (
             <motion.div 
               key={post.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass-card p-0 overflow-hidden flex flex-col group hover:border-cyan-electric/30"
             >
                <div className="h-48 overflow-hidden">
                   <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={post.title} />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                   <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-electric mb-3">{post.category}</div>
                   <h3 className="text-xl font-display font-bold mb-4 group-hover:text-cyan-electric transition-colors line-clamp-2">{post.title}</h3>
                   <p className="text-sm text-soft-white/60 mb-6 line-clamp-3">{post.excerpt}</p>
                   <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                      <div className="text-[10px] text-soft-white/40 uppercase font-bold tracking-widest">{post.date}</div>
                      <button className="text-xs font-bold text-cyan-electric flex items-center gap-1 group/btn">
                         Level Up <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Newsletter Banner */}
        <div className="mt-24 glass-card bg-gradient-to-r from-[#05081a] to-cyan-electric/10 p-12 text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
           <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-display font-bold">Stay ahead of the <span className="text-cyan-electric italic">Curve</span>.</h2>
              <p className="text-soft-white/60">Get the latest tutorials, industry insights, and course discounts delivered to your inbox every Friday.</p>
           </div>
           <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="email@example.com" className="px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none min-w-[300px]" />
              <button className="btn-primary py-4 px-8">Join Learning Hub</button>
           </div>
        </div>
      </div>
    </div>
  );
}
