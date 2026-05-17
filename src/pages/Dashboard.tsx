import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, BookOpen, Award, BarChart3, Users, Settings, LogOut, Play, Flame, Search, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BookOpen, label: 'My Courses' },
  { icon: Award, label: 'Certificates' },
  { icon: BarChart3, label: 'Progress' },
  { icon: Users, label: 'Community' },
  { icon: Settings, label: 'Settings' },
];

const ENROLLED_COURSES = [
  {
    title: 'Full-Stack Web Dev',
    instructor: 'David Chen',
    progress: 75,
    lastLesson: 'Advanced React Patterns',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Python for AI',
    instructor: 'Sarah Jenkins',
    progress: 45,
    lastLesson: 'NumPy Foundations',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-20 flex bg-[#05081a]">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 h-[calc(100vh-80px)] border-r border-white/5 bg-navy-deep sticky top-20 py-8 px-6">
        <div className="flex items-center gap-4 mb-10 px-2">
           <div className="w-12 h-12 rounded-full border-2 border-cyan-electric p-1">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100" className="w-full h-full rounded-full" alt="Avatar" />
           </div>
           <div>
              <p className="font-bold text-soft-white">Tobi Adelakun</p>
              <div className="flex items-center gap-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-cyan-electric"></div>
                 <p className="text-[10px] uppercase font-bold text-cyan-electric tracking-widest leading-none">Pro Member</p>
              </div>
           </div>
        </div>

        <nav className="flex-1 space-y-2">
           {SIDEBAR_ITEMS.map((item) => (
              <a 
                key={item.label}
                href="#" 
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-xl transition-all group",
                  item.active ? "bg-cyan-electric text-navy-deep shadow-glow-cyan" : "text-soft-white/60 hover:bg-white/5 hover:text-soft-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </a>
           ))}
        </nav>

        <Link to="/auth" className="flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
           <LogOut className="w-5 h-5" />
           <span className="font-medium">Logout</span>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
           <div>
              <h1 className="text-3xl font-display font-bold mb-1">Welcome back, Tobi 👋</h1>
              <p className="text-soft-white/40 text-sm">Saturday, May 17, 2025</p>
           </div>
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-soft-white/40" />
                 <input type="text" placeholder="Search courses..." className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-electric text-sm" />
              </div>
              <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg relative">
                 <Bell className="w-5 h-5 text-soft-white" />
                 <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-navy-deep"></div>
              </button>
           </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Courses', value: '8', icon: BookOpen, color: 'text-cyan-electric' },
              { label: 'Completed', value: '124', icon: Play, color: 'text-green-400' },
              { label: 'Hours Used', value: '45.2', icon: BarChart3, color: 'text-purple-400' },
              { label: 'Certificates', value: '4', icon: Award, color: 'text-accent-gold' },
            ].map(stat => (
              <div key={stat.label} className="glass-card p-6 flex items-center justify-between">
                 <div>
                    <div className="text-2xl font-display font-bold mb-1">{stat.value}</div>
                    <p className="text-xs font-bold uppercase text-soft-white/40 tracking-wider font-display uppercase">{stat.label}</p>
                 </div>
                 <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                    <stat.icon className="w-6 h-6" />
                 </div>
              </div>
            ))}
        </div>

        {/* Learning Heatmap Placeholder */}
        <div className="glass-card mb-12 p-8">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-display font-bold flex items-center gap-2">
                 <Flame className="w-5 h-5 text-orange-500" /> 12-Day Learning Streak
              </h3>
              <div className="flex gap-1">
                 {['L', 'M', 'R', 'T', 'W'].map(b => (
                    <div key={b} className="text-[10px] text-soft-white/20 uppercase font-bold w-4 text-center">{b}</div>
                 ))}
              </div>
           </div>
           <div className="flex flex-wrap gap-2">
              {Array.from({ length: 60 }).map((_, i) => {
                 const intensity = Math.random();
                 return (
                   <div 
                     key={i} 
                     className={cn(
                       "w-4 h-4 rounded-sm",
                       intensity > 0.8 ? "bg-cyan-electric" :
                       intensity > 0.5 ? "bg-cyan-electric/60" :
                       intensity > 0.2 ? "bg-cyan-electric/20" : "bg-white/5"
                     )}
                   />
                 );
              })}
           </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
           {/* Active Learning */}
           <div className="xl:col-span-2 space-y-6">
              <h3 className="text-xl font-display font-bold">Continue Learning</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {ENROLLED_COURSES.map(course => (
                    <div key={course.title} className="glass-card p-4 space-y-4 group cursor-pointer hover:border-cyan-electric/30">
                       <div className="relative h-32 rounded-lg overflow-hidden">
                          <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={course.title} />
                          <div className="absolute inset-0 bg-navy-deep/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                             <Play className="w-8 h-8 text-cyan-electric fill-cyan-electric" />
                          </div>
                       </div>
                       <div>
                          <h4 className="font-bold text-lg mb-1">{course.title}</h4>
                          <p className="text-xs text-soft-white/40 mb-4">Instructor: {course.instructor}</p>
                          <div className="space-y-2">
                             <div className="flex justify-between text-xs">
                                <span>Progress</span>
                                <span className="text-cyan-electric font-bold">{course.progress}%</span>
                             </div>
                             <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${course.progress}%` }}
                                  className="h-full bg-cyan-electric shadow-glow-cyan"
                                />
                             </div>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* Achievements / Side bits */}
           <div className="space-y-8">
              <div className="glass-card">
                 <h3 className="text-lg font-display font-bold mb-6">Recent Activity</h3>
                 <div className="space-y-6">
                    {[
                      { icon: BookOpen, text: 'Completed Lesson: React Hooks', time: '2 hours ago' },
                      { icon: Award, text: 'Earned Badge: Python Specialist', time: 'Yesterday' },
                      { icon: Play, text: 'Started: Advanced SQL Optimization', time: '2 days ago' },
                    ].map((act, i) => (
                      <div key={i} className="flex gap-4 group">
                         <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-cyan-electric/10 transition-colors">
                            <act.icon className="w-4 h-4 text-cyan-electric" />
                         </div>
                         <div>
                            <p className="text-sm font-medium leading-none mb-1">{act.text}</p>
                            <p className="text-[10px] uppercase text-soft-white/40 tracking-widest">{act.time}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
