import React, { useState } from 'react';
import { Search, Filter, Star, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Web Development', 'Data Science', 'Cybersecurity', 'AI & ML', 'Design'];

const COURSES = [
  {
    id: 1,
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Web Development',
    instructor: 'David Chen',
    rating: 4.8,
    reviews: 1240,
    duration: '24 Weeks',
    lessons: 156,
    level: 'Beginner',
    price: 499,
    oldPrice: 899,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Advanced Python for Data Science',
    category: 'Data Science',
    instructor: 'Sarah Jenkins',
    rating: 4.9,
    reviews: 850,
    duration: '12 Weeks',
    lessons: 84,
    level: 'Intermediate',
    price: 349,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Ethical Hacking & Network Security',
    category: 'Cybersecurity',
    instructor: 'Marcus Thorne',
    rating: 4.7,
    reviews: 620,
    duration: '16 Weeks',
    lessons: 112,
    level: 'Advanced',
    price: 599,
    oldPrice: 750,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Machine Learning A-Z: Hands-On',
    category: 'AI & ML',
    instructor: 'Elena Rodriguez',
    rating: 4.9,
    reviews: 2100,
    duration: '20 Weeks',
    lessons: 180,
    level: 'Intermediate',
    price: 449,
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    instructor: 'Leo Vance',
    rating: 4.6,
    reviews: 430,
    duration: '10 Weeks',
    lessons: 65,
    level: 'Beginner',
    price: 299,
    image: 'https://images.unsplash.com/photo-1541462608141-ad511a7ee596?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'React & Next.js Professional',
    category: 'Web Development',
    instructor: 'James Wilson',
    rating: 4.8,
    reviews: 980,
    duration: '14 Weeks',
    lessons: 92,
    level: 'Intermediate',
    price: 399,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = COURSES.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">
              Explore Our <span className="text-cyan-electric">Courses</span>
            </h1>
            <p className="text-soft-white/60 max-w-xl">
              Choose from over 50+ cutting-edge technology courses designed to transform your career.
            </p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-white/40" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-electric transition-colors"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-12 border-b border-white/5 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === cat 
                  ? "bg-cyan-electric text-navy-deep" 
                  : "bg-white/5 text-soft-white/60 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
          <div className="ml-auto text-sm text-soft-white/40">
            Showing {filteredCourses.length} courses
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card p-0 overflow-hidden group hover:border-cyan-electric/50 hover:shadow-glow-cyan"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-cyan-electric text-navy-deep text-xs font-bold rounded-full">
                    {course.category}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-soft-white/40 font-bold uppercase tracking-wider">
                    <span>{course.instructor}</span>
                    <div className="flex items-center gap-1 text-accent-gold">
                      <Star className="w-3 h-3 fill-accent-gold" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold group-hover:text-cyan-electric transition-colors line-clamp-2">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm text-soft-white/60">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.lessons} lessons</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-display font-bold text-cyan-electric">${course.price}</span>
                      {course.oldPrice && (
                        <span className="ml-2 text-sm text-soft-white/40 line-through">${course.oldPrice}</span>
                      )}
                    </div>
                    <button className="p-2 bg-white/5 hover:bg-cyan-electric hover:text-navy-deep rounded-lg transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
