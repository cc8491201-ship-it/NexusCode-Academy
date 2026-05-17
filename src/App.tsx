import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Instructors from './pages/Instructors';
import Dashboard from './pages/Dashboard';
import Blog from './pages/Blog';
import CourseDetail from './pages/CourseDetail';
import { AnimatePresence, motion } from 'motion/react';

// Placeholder Pages for remaining
const Placeholder = ({ name }: { name: string }) => (
  <div className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center text-center">
    <h1 className="text-4xl font-display font-bold mb-4">{name} Page</h1>
    <p className="text-soft-white/60">This module is under development. Coming soon!</p>
  </div>
);

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-navy-deep overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/full-stack-bootcamp" element={<CourseDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/instructors" element={<Instructors />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Placeholder name="404" />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
