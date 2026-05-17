import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Github, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 flex">
      {/* Decorative Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#05081a] relative overflow-hidden flex-col justify-center px-16">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,212,255,0.1)_0%,transparent_50%)]"></div>
          <div className="grid grid-cols-10 h-full w-full">
             {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="h-full border-r border-white/5"></div>
             ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10 space-y-8"
        >
          <div className="flex items-center gap-3">
             <Code2 className="w-10 h-10 text-cyan-electric" />
             <h2 className="text-3xl font-display font-bold">NexusCode</h2>
          </div>
          <h1 className="text-5xl font-display font-bold leading-tight">
             Join the tribe of <span className="text-cyan-electric">future-builders</span>.
          </h1>
          <p className="text-xl text-soft-white/60">
             &quot;The instructors at NexusCode didn&apos;t just teach me how to code; they taught me how to think like an engineer.&quot;
          </p>
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-cyan-electric/20 border border-cyan-electric/20"></div>
             <div>
                <p className="font-bold">Adebayo Oluwaseun</p>
                <p className="text-sm text-soft-white/40">Full-Stack Graduate @ Flutterwave</p>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Auth Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-navy-deep">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-soft-white/60">
              {isLogin ? 'Enter your credentials to access your dashboard' : 'Start your journey with us today'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <label className="text-sm font-medium text-soft-white/60">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-white/40" />
                    <input type="text" placeholder="John Doe" className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-sm font-medium text-soft-white/60">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-white/40" />
                <input type="email" placeholder="email@example.com" required className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-soft-white/60">Password</label>
                {isLogin && <button type="button" className="text-xs text-cyan-electric hover:underline">Forgot password?</button>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-white/40" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="••••••••" 
                  required 
                  className="w-full pl-12 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-electric focus:outline-none transition-colors" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-soft-white/40 hover:text-soft-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? <div className="w-5 h-5 border-2 border-navy-deep border-t-transparent rounded-full animate-spin"></div> : (isLogin ? 'Login to Dashboard' : 'Create My Account')}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-navy-deep px-4 text-soft-white/40">Or continue with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"></path><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"></path><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path></svg>
                <span>Google</span>
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-soft-white/60">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-cyan-electric font-bold hover:underline">
              {isLogin ? 'Register now' : 'Login here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
